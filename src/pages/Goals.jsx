import React, { useState, useEffect } from 'react';
import { Plus, Target, Calendar, TrendingUp, CheckCircle, Clock, Edit, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, Button, LoadingSpinner, Tooltip, Modal, Form, Input, Select, Textarea, SubmitButton, SortableList } from '../components';
import { monthlyGoalsData as goalsData } from '../data/mockData';

const Goals = () => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showNewGoalModal, setShowNewGoalModal] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      // Extract goals from current year (2024) and flatten into array
      const currentYear = 2024;
      const yearData = goalsData[currentYear] || {};
      const allGoals = [];
      
      Object.keys(yearData).forEach(monthKey => {
        const monthData = yearData[monthKey];
        if (monthData && monthData.goals) {
          allGoals.push(...monthData.goals.map(goal => ({
            ...goal,
            month: parseInt(monthKey) - 1, // Convert to 0-based index
            monthName: monthData.month
          })));
        }
      });
      
      setGoals(allGoals);
      setLoading(false);
    }, 800);
  }, []);

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getMonthGoals = (monthIndex) => {
    return goals.filter(goal => goal.month === monthIndex);
  };

  const calculateProgress = (goal) => {
    return Math.round((goal.completed / goal.total) * 100);
  };

  const getProgressColor = (progress) => {
    if (progress >= 80) return 'bg-gradient-to-r from-green-500 to-emerald-500';
    if (progress >= 50) return 'bg-gradient-to-r from-yellow-500 to-orange-500';
    return 'bg-gradient-to-r from-blue-500 to-sky-500';
  };

  const handleNewGoal = (formData) => {
    const newGoal = {
      id: Date.now(),
      title: formData.title,
      description: formData.description,
      category: formData.category,
      priority: formData.priority,
      month: parseInt(formData.month),
      total: parseInt(formData.total),
      completed: 0,
      deadline: formData.deadline
    };
    
    setGoals(prev => [newGoal, ...prev]);
    setShowNewGoalModal(false);
  };

  const handleEditGoal = (formData) => {
    setGoals(prev => prev.map(goal => 
      goal.id === editingGoal.id 
        ? { ...goal, ...formData, month: parseInt(formData.month), total: parseInt(formData.total) }
        : goal
    ));
    setEditingGoal(null);
  };

  const handleDeleteGoal = (goalId) => {
    setGoals(prev => prev.filter(goal => goal.id !== goalId));
  };

  const updateGoalProgress = (goalId, completed) => {
    setGoals(prev => prev.map(goal => 
      goal.id === goalId ? { ...goal, completed: Math.min(completed, goal.total) } : goal
    ));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const MonthCard = ({ monthIndex, monthName }) => {
    const monthGoals = getMonthGoals(monthIndex);
    const totalGoals = monthGoals.length;
    const completedGoals = monthGoals.filter(goal => calculateProgress(goal) === 100).length;
    const avgProgress = totalGoals > 0 
      ? Math.round(monthGoals.reduce((sum, goal) => sum + calculateProgress(goal), 0) / totalGoals)
      : 0;

    return (
      <Card 
        className={`cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-100 p-0 ${
          selectedMonth === monthIndex ? 'ring-2 ring-green-500 bg-gradient-to-br from-green-50 to-emerald-50' : 'hover:bg-gradient-to-br hover:from-blue-50 hover:to-sky-50'
        }`}
        onClick={() => setSelectedMonth(monthIndex)}
      >
        <CardContent className="">
          <div className="text-center">
            <h3 className="font-semibold text-neutral-900 ">{monthName}</h3>
            <div className="text-xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-1">
              {completedGoals}/{totalGoals}
            </div>
            <p className="text-xs text-neutral-500 mb-3">Goals completed</p>
            
            {/* Progress Circle */}
            <div className="relative w-16 h-16 mx-auto mb-2">
              <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-gray-200"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className={avgProgress >= 80 ? 'text-green-500' : avgProgress >= 50 ? 'text-yellow-500' : 'text-blue-500'}
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={`${avgProgress}, 100`}
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-semibold">{avgProgress}%</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const GoalItem = ({ goal }) => {
    const progress = calculateProgress(goal);
    
    return (
      <div className="bg-gradient-to-br from-white via-blue-50 to-sky-50 rounded-lg border border-blue-200 p-4 hover:shadow-lg hover:border-blue-300 transition-all duration-300">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center">
            <Target className="h-5 w-5 text-green-500 mr-2" />
            <h4 className="font-medium text-neutral-900">{goal.title}</h4>
          </div>
          <div className="flex items-center space-x-2">
            {progress === 100 && (
              <CheckCircle className="h-5 w-5 text-green-500" />
            )}
            <Tooltip content="Edit goal">
              <button
                onClick={() => setEditingGoal(goal)}
                className="p-1 text-gray-400 hover:text-blue-500 transition-colors hover:bg-blue-50 rounded"
              >
                <Edit className="h-4 w-4" />
              </button>
            </Tooltip>
            <Tooltip content="Delete goal">
              <button
                onClick={() => handleDeleteGoal(goal.id)}
                className="p-1 text-gray-400 hover:text-red-500 transition-colors hover:bg-red-50 rounded"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </Tooltip>
          </div>
        </div>
        
        <p className="text-sm text-neutral-600 mb-3">{goal.description}</p>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-neutral-500">Progress</span>
            <div className="flex items-center space-x-2">
              <input
                type="number"
                min="0"
                max={goal.total}
                value={goal.completed}
                onChange={(e) => updateGoalProgress(goal.id, parseInt(e.target.value) || 0)}
                className="w-12 px-1 py-0.5 text-xs border border-neutral-300 rounded bg-white text-neutral-900"
              />
              <span className="font-medium text-neutral-900">/{goal.total}</span>
            </div>
          </div>
          
          <div className="w-full bg-neutral-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all ${getProgressColor(progress)}`}
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          
          <div className="flex justify-between items-center text-xs text-neutral-500">
            <span>{progress}% complete</span>
            <span className="flex items-center">
              <Clock className="h-3 w-3 mr-1" />
              {goal.deadline}
            </span>
          </div>
        </div>
      </div>
    );
  };

  const selectedMonthGoals = getMonthGoals(selectedMonth);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 p-6 rounded-xl border border-green-200">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Monthly Goals</h1>
          <p className="text-emerald-700 mt-1">Track and manage your goals throughout the year</p>
        </div>
        <Tooltip content="Add new goal">
          <Button 
            onClick={() => setShowNewGoalModal(true)}
            className="flex items-center bg-gradient-to-r cursor-pointer from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add New Goal
          </Button>
        </Tooltip>
      </div>

      {/* Year Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center text-neutral-900">
            <Calendar className="h-5 w-5 mr-2" />
            Year Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {months.map((month, index) => (
              <MonthCard key={index} monthIndex={index} monthName={month} />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Selected Month Goals */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-neutral-900">
            <div className="flex items-center">
              <Target className="h-5 w-5 mr-2" />
              {months[selectedMonth]} Goals
            </div>
            <span className="text-sm font-normal text-neutral-500">
              {selectedMonthGoals.length} goals
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {selectedMonthGoals.length > 0 ? (
            <SortableList
              items={selectedMonthGoals}
              onReorder={(reorderedGoals) => {
                const otherGoals = goals.filter(g => g.month !== selectedMonth);
                setGoals([...otherGoals, ...reorderedGoals]);
              }}
              renderItem={(goal) => <GoalItem key={goal.id} goal={goal} />}
              className="grid gap-4 md:grid-cols-2"
            />
          ) : (
            <div className="text-center py-8">
              <Target className="mx-auto h-12 w-12 text-neutral-400" />
              <h3 className="mt-2 text-sm font-medium text-neutral-900">
                No goals for {months[selectedMonth]}
              </h3>
              <p className="mt-1 text-sm text-neutral-500">
                Start by adding your goals for this month
              </p>
              <div className="mt-6">
                <Button onClick={() => setShowNewGoalModal(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Goal
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* New Goal Modal */}
      <Modal
        isOpen={showNewGoalModal}
        onClose={() => setShowNewGoalModal(false)}
        title="Add New Goal"
      >
        <Form onSubmit={handleNewGoal}>
          <Input
            name="title"
            label="Goal Title"
            placeholder="Enter goal title"
            required
          />
          <Textarea
            name="description"
            label="Description"
            placeholder="Describe your goal"
            rows={3}
          />
          <div className="grid grid-cols-2 gap-4">
            <Select
              name="category"
              label="Category"
              options={[
                { value: 'personal', label: 'Personal' },
                { value: 'work', label: 'Work' },
                { value: 'health', label: 'Health' },
                { value: 'learning', label: 'Learning' }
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
          <div className="grid grid-cols-3 gap-4">
            <Select
              name="month"
              label="Month"
              options={months.map((month, index) => ({ value: index.toString(), label: month }))}
              defaultValue={selectedMonth.toString()}
              required
            />
            <Input
              name="total"
              label="Target"
              type="number"
              min="1"
              placeholder="100"
              required
            />
            <Input
              name="deadline"
              label="Deadline"
              type="date"
              required
            />
          </div>
          <SubmitButton>Add Goal</SubmitButton>
        </Form>
      </Modal>

      {/* Edit Goal Modal */}
      <Modal
        isOpen={!!editingGoal}
        onClose={() => setEditingGoal(null)}
        title="Edit Goal"
      >
        {editingGoal && (
          <Form onSubmit={handleEditGoal} defaultValues={editingGoal}>
            <Input
              name="title"
              label="Goal Title"
              placeholder="Enter goal title"
              required
            />
            <Textarea
              name="description"
              label="Description"
              placeholder="Describe your goal"
              rows={3}
            />
            <div className="grid grid-cols-2 gap-4">
              <Select
                name="category"
                label="Category"
                options={[
                  { value: 'personal', label: 'Personal' },
                  { value: 'work', label: 'Work' },
                  { value: 'health', label: 'Health' },
                  { value: 'learning', label: 'Learning' }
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
            <div className="grid grid-cols-3 gap-4">
              <Select
                name="month"
                label="Month"
                options={months.map((month, index) => ({ value: index.toString(), label: month }))}
                required
              />
              <Input
                name="total"
                label="Target"
                type="number"
                min="1"
                placeholder="100"
                required
              />
              <Input
                name="deadline"
                label="Deadline"
                type="date"
                required
              />
            </div>
            <SubmitButton>Update Goal</SubmitButton>
          </Form>
        )}
      </Modal>
    </div>
  );
};

export default Goals;