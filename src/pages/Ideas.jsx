import React, { useState, useEffect } from 'react';
import { Plus, Lightbulb, Clock, CheckCircle, XCircle, Edit, Trash2, Search, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, Button, LoadingSpinner, Tooltip, Modal, Form, Input, Select, Textarea, SubmitButton, DragDrop } from '../components';
import { ideasData } from '../data/mockData';

const Ideas = () => {
  const [activeTab, setActiveTab] = useState('active');
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showNewIdeaModal, setShowNewIdeaModal] = useState(false);
  const [editingIdea, setEditingIdea] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setIdeas([...ideasData.active, ...ideasData.completed]);
      setLoading(false);
    }, 600);
  }, []);

  const activeIdeas = ideas.filter(idea => idea.status === 'active' || idea.status === 'pending');
  const completedIdeas = ideas.filter(idea => idea.status === 'completed' || idea.status === 'failed');

  const handleNewIdea = (formData) => {
    const newIdea = {
      id: Date.now(),
      title: formData.title,
      description: formData.description,
      category: formData.category,
      priority: formData.priority,
      status: 'pending',
      createdDate: new Date().toLocaleDateString(),
      completedDate: null
    };
    
    setIdeas(prev => [newIdea, ...prev]);
    setShowNewIdeaModal(false);
  };

  const handleEditIdea = (formData) => {
    setIdeas(prev => prev.map(idea => 
      idea.id === editingIdea.id 
        ? { ...idea, ...formData }
        : idea
    ));
    setEditingIdea(null);
  };

  const handleDeleteIdea = (ideaId) => {
    setIdeas(prev => prev.filter(idea => idea.id !== ideaId));
  };

  const updateIdeaStatus = (ideaId, status) => {
    setIdeas(prev => prev.map(idea => 
      idea.id === ideaId 
        ? { 
            ...idea, 
            status, 
            completedDate: status === 'completed' ? new Date().toLocaleDateString() : null 
          }
        : idea
    ));
  };

  const filteredIdeas = ideas.filter(idea => {
    const matchesSearch = idea.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         idea.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || idea.category === filterCategory;
    const matchesTab = activeTab === 'active' 
      ? ['active', 'pending'].includes(idea.status)
      : ['completed', 'failed'].includes(idea.status);
    
    return matchesSearch && matchesCategory && matchesTab;
  });

  const getStatusBadge = (status) => {
    const badges = {
      active: { color: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border border-green-200', icon: CheckCircle, text: 'Active' },
    pending: { color: 'bg-gradient-to-r from-yellow-100 to-amber-100 text-amber-800 border border-amber-200', icon: Clock, text: 'Pending' },
    completed: { color: 'bg-gradient-to-r from-blue-100 to-sky-100 text-blue-800 border border-blue-200', icon: CheckCircle, text: 'Completed' },
    failed: { color: 'bg-gradient-to-r from-red-100 to-rose-100 text-red-800 border border-red-200', icon: XCircle, text: 'Failed' }
    };
    
    const badge = badges[status];
    const Icon = badge.icon;
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${badge.color}`}>
        <Icon className="h-3 w-3 mr-1" />
        {badge.text}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const IdeaCard = ({ idea }) => (
    <Card className="hover:shadow-xl transition-all p-0 duration-300 bg-gradient-to-br from-white via-gray-50 to-blue-50 border-l-4 border-l-blue-400 hover:border-l-blue-500">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center">
            <Lightbulb className="h-5 w-5 text-yellow-500 mr-2" />
            <h3 className="text-lg font-semibold text-neutral-900">{idea.title}</h3>
          </div>
          <div className="flex items-center space-x-2">
            {getStatusBadge(idea.status)}
            <Tooltip content="Edit idea">
              <button
                onClick={() => setEditingIdea(idea)}
                className="p-1 text-gray-400 hover:text-blue-500 transition-colors"
              >
                <Edit className="h-4 w-4" />
              </button>
            </Tooltip>
            <Tooltip content="Delete idea">
              <button
                onClick={() => handleDeleteIdea(idea.id)}
                className="p-1 text-gray-400 hover:text-red-500 transition-colors hover:bg-red-50 rounded"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </Tooltip>
          </div>
        </div>
        
        <p className="text-neutral-600 mb-4 line-clamp-2">{idea.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="text-sm text-neutral-500">
            <span>Created: {idea.createdDate}</span>
            {idea.completedDate && (
              <span className="block">Completed: {idea.completedDate}</span>
            )}
          </div>
          
          
        </div>
        
        {idea.tags && idea.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {idea.tags.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between bg-gradient-to-r from-yellow-50 via-orange-50 to-amber-50 p-6 rounded-xl border border-yellow-200">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">أفكاري</h1>
          <p className="text-amber-700 mt-1">إدارة وتتبع جميع أفكارك الإبداعية</p>
        </div>
        <Button className="flex items-center cursor-pointer bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white shadow-lg hover:shadow-xl transition-all duration-300">
          <Plus className="h-4 w-4 ml-2" />
          إضافة فكرة جديدة
        </Button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gradient-to-r from-yellow-200 to-orange-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('active')}
            className={`py-3 px-4 border-b-2 font-medium text-sm rounded-t-lg transition-all duration-300 ${
              activeTab === 'active'
                ? 'border-yellow-500 text-yellow-600 bg-gradient-to-t from-yellow-50 to-transparent'
                : 'border-transparent text-gray-500 hover:text-yellow-600 hover:border-yellow-300 hover:bg-yellow-50'
            }`}
          >
            الأفكار النشطة ({activeIdeas.length})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`py-3 px-4 border-b-2 font-medium text-sm rounded-t-lg transition-all duration-300 ${
              activeTab === 'completed'
                ? 'border-blue-500 text-blue-600 bg-gradient-to-t from-blue-50 to-transparent'
                : 'border-transparent text-gray-500 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50'
            }`}
          >
            الأفكار المكتملة/الفاشلة ({completedIdeas.length})
          </button>
        </nav>
      </div>

      {/* Ideas Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredIdeas.map(idea => (
          <IdeaCard key={idea.id} idea={idea} />
        ))}
      </div>

      {/* Empty State */}
      {filteredIdeas.length === 0 && (
        <div className="text-center py-12">
          <Lightbulb className="mx-auto h-12 w-12 text-neutral-400" />
          <h3 className="mt-2 text-sm font-medium text-neutral-900">
            {searchTerm || filterCategory !== 'all' 
              ? 'No ideas match your search'
              : activeTab === 'active' 
                ? 'No active ideas' 
                : 'No completed ideas'
            }
          </h3>
          <p className="mt-1 text-sm text-neutral-500">
            {searchTerm || filterCategory !== 'all'
              ? 'Try adjusting your search or filter criteria'
              : activeTab === 'active' 
                ? 'Start by adding your new ideas here'
                : 'Completed ideas will appear here'
            }
          </p>
          {activeTab === 'active' && !searchTerm && filterCategory === 'all' && (
            <div className="mt-6">
              <Button onClick={() => setShowNewIdeaModal(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add New Idea
              </Button>
            </div>
          )}
        </div>
      )}

      {/* New Idea Modal */}
      <Modal
        isOpen={showNewIdeaModal}
        onClose={() => setShowNewIdeaModal(false)}
        title="Add New Idea"
      >
        <Form onSubmit={handleNewIdea}>
          <Input
            name="title"
            label="Idea Title"
            placeholder="Enter your idea title"
            required
          />
          <Textarea
            name="description"
            label="Description"
            placeholder="Describe your idea in detail"
            rows={4}
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <Select
              name="category"
              label="Category"
              options={[
                { value: 'business', label: 'Business' },
                { value: 'personal', label: 'Personal' },
                { value: 'tech', label: 'Technology' },
                { value: 'creative', label: 'Creative' }
              ]}
              required
            />
            <Select
              name="priority"
              label="Priority"
              options={[
                { value: 'low', label: 'Low' },
                { value: 'medium', label: 'Medium' },
                { value: 'high', label: 'High' }
              ]}
              required
            />
          </div>
          <SubmitButton>Add Idea</SubmitButton>
        </Form>
      </Modal>

      {/* Edit Idea Modal */}
      <Modal
        isOpen={!!editingIdea}
        onClose={() => setEditingIdea(null)}
        title="Edit Idea"
      >
        {editingIdea && (
          <Form onSubmit={handleEditIdea} defaultValues={editingIdea}>
            <Input
              name="title"
              label="Idea Title"
              placeholder="Enter your idea title"
              required
            />
            <Textarea
              name="description"
              label="Description"
              placeholder="Describe your idea in detail"
              rows={4}
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <Select
                name="category"
                label="Category"
                options={[
                  { value: 'business', label: 'Business' },
                  { value: 'personal', label: 'Personal' },
                  { value: 'tech', label: 'Technology' },
                  { value: 'creative', label: 'Creative' }
                ]}
                required
              />
              <Select
                name="priority"
                label="Priority"
                options={[
                  { value: 'low', label: 'Low' },
                  { value: 'medium', label: 'Medium' },
                  { value: 'high', label: 'High' }
                ]}
                required
              />
            </div>
            <SubmitButton>Update Idea</SubmitButton>
          </Form>
        )}
      </Modal>
    </div>
  );
};

export default Ideas;