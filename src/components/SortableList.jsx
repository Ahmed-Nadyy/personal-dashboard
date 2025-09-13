import React, { useState, useRef } from 'react';
import { cn } from '../utils/cn';
import { GripVertical, ChevronUp, ChevronDown } from 'lucide-react';

const SortableList = ({ 
  items, 
  onReorder, 
  renderItem, 
  keyExtractor = (item, index) => item.id || index,
  className,
  itemClassName,
  handleClassName,
  disabled = false
}) => {
  const [draggedItem, setDraggedItem] = useState(null);
  const [draggedOver, setDraggedOver] = useState(null);
  const draggedElement = useRef(null);
  const draggedIndex = useRef(null);

  const handleDragStart = (e, item, index) => {
    if (disabled) return;
    
    setDraggedItem(item);
    draggedIndex.current = index;
    draggedElement.current = e.target.closest('[data-sortable-item]');
    
    // Set drag image
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', e.target.outerHTML);
    
    // Add dragging class after a small delay to avoid flickering
    setTimeout(() => {
      if (draggedElement.current) {
        draggedElement.current.classList.add('opacity-50', 'scale-95');
      }
    }, 0);
  };

  const handleDragEnd = (e) => {
    if (disabled) return;
    
    setDraggedItem(null);
    setDraggedOver(null);
    draggedIndex.current = null;
    
    if (draggedElement.current) {
      draggedElement.current.classList.remove('opacity-50', 'scale-95');
      draggedElement.current = null;
    }
  };

  const handleDragOver = (e) => {
    if (disabled) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDragEnter = (e, item, index) => {
    if (disabled || draggedItem === item) return;
    setDraggedOver(index);
  };

  const handleDragLeave = (e) => {
    if (disabled) return;
    // Only clear if we're leaving the container, not moving between children
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setDraggedOver(null);
    }
  };

  const handleDrop = (e, targetItem, targetIndex) => {
    if (disabled) return;
    
    e.preventDefault();
    
    if (draggedItem && draggedIndex.current !== null && draggedIndex.current !== targetIndex) {
      const newItems = [...items];
      const draggedItemData = newItems[draggedIndex.current];
      
      // Remove the dragged item
      newItems.splice(draggedIndex.current, 1);
      
      // Insert at new position
      const insertIndex = draggedIndex.current < targetIndex ? targetIndex - 1 : targetIndex;
      newItems.splice(insertIndex, 0, draggedItemData);
      
      onReorder?.(newItems);
    }
    
    setDraggedOver(null);
  };

  const moveItem = (fromIndex, toIndex) => {
    if (disabled || fromIndex === toIndex) return;
    
    const newItems = [...items];
    const [movedItem] = newItems.splice(fromIndex, 1);
    newItems.splice(toIndex, 0, movedItem);
    
    onReorder?.(newItems);
  };

  const moveUp = (index) => {
    if (index > 0) {
      moveItem(index, index - 1);
    }
  };

  const moveDown = (index) => {
    if (index < items.length - 1) {
      moveItem(index, index + 1);
    }
  };

  return (
    <div className={cn('space-y-2', className)}>
      {items.map((item, index) => {
        const key = keyExtractor(item, index);
        const isDragged = draggedItem === item;
        const isDraggedOver = draggedOver === index;
        
        return (
          <div
            key={key}
            data-sortable-item
            className={cn(
              'group relative bg-white border border-neutral-200 rounded-lg transition-all duration-200',
              isDragged && 'opacity-50 scale-95',
              isDraggedOver && 'ring-2 ring-primary-500 ring-opacity-50',
              !disabled && 'hover:shadow-md',
              itemClassName
            )}
            draggable={!disabled}
            onDragStart={(e) => handleDragStart(e, item, index)}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDragEnter={(e) => handleDragEnter(e, item, index)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, item, index)}
          >
            {/* Drop indicator */}
            {isDraggedOver && (
              <div className="absolute -top-1 left-0 right-0 h-0.5 bg-primary-500 rounded-full" />
            )}
            
            <div className="flex items-center p-4">
              {/* Drag Handle */}
              {!disabled && (
                <div className={cn(
                  'flex flex-col items-center space-y-1 mr-3 cursor-grab active:cursor-grabbing',
                  'text-neutral-400 hover:text-neutral-600',
                  handleClassName
                )}>
                  <GripVertical className="w-5 h-5" />
                </div>
              )}
              
              {/* Item Content */}
              <div className="flex-1 min-w-0">
                {renderItem ? renderItem(item, index) : (
                  <div className="text-sm text-neutral-900">
                    {typeof item === 'string' ? item : JSON.stringify(item)}
                  </div>
                )}
              </div>
              
              {/* Move Buttons (Alternative to drag & drop) */}
              {!disabled && (
                <div className="flex flex-col space-y-1 ml-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => moveUp(index)}
                    disabled={index === 0}
                    className={cn(
                      'p-1 rounded text-neutral-400 hover:text-neutral-600',
                      'disabled:opacity-30 disabled:cursor-not-allowed',
                      'hover:bg-neutral-100'
                    )}
                    title="Move up"
                  >
                    <ChevronUp className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => moveDown(index)}
                    disabled={index === items.length - 1}
                    className={cn(
                      'p-1 rounded text-neutral-400 hover:text-neutral-600',
                      'disabled:opacity-30 disabled:cursor-not-allowed',
                      'hover:bg-neutral-100'
                    )}
                    title="Move down"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}
      
      {items.length === 0 && (
        <div className="text-center py-8 text-neutral-500">
          <p>No items to display</p>
        </div>
      )}
    </div>
  );
};

// Simple sortable item component for basic use cases
export const SortableItem = ({ children, className, ...props }) => {
  return (
    <div className={cn('p-4 bg-white rounded-lg border border-neutral-200', className)} {...props}>
      {children}
    </div>
  );
};

export default SortableList;