import React, { useState, useEffect } from 'react';
import { Plus, FolderOpen, Calendar, User, Clock, AlertCircle, Play, Pause, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, Button, LoadingSpinner, Tooltip, Modal, Form, Input, Select, Textarea, SubmitButton } from '../components';
import { currentProjectsData as projectsData } from '../data/mockData';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setProjects(projectsData);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredProjects = projects.filter(project => {
    const matchesFilter = filter === 'all' || project.status === filter;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status) => {
    const badges = {
      active: { 
        color: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border border-green-200', 
        icon: Play, 
        text: 'Active' 
      },
      'on-hold': { 
        color: 'bg-gradient-to-r from-yellow-100 to-amber-100 text-amber-800 border border-amber-200', 
        icon: Pause, 
        text: 'On Hold' 
      },
      planning: { 
        color: 'bg-gradient-to-r from-blue-100 to-sky-100 text-blue-800 border border-blue-200', 
        icon: Clock, 
        text: 'Planning' 
      }
    };
    
    const badge = badges[status] || badges.planning; // Fallback to planning if status not found
    const Icon = badge.icon;
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${badge.color}`}>
        <Icon className="h-3 w-3 mr-1" />
        {badge.text}
      </span>
    );
  };

  const getPriorityBadge = (priority) => {
    const colors = {
      high: 'bg-gradient-to-r from-red-100 to-rose-100 text-red-800 border border-red-200',
      medium: 'bg-gradient-to-r from-yellow-100 to-amber-100 text-yellow-800 border border-yellow-200',
      low: 'bg-gradient-to-r from-gray-100 to-slate-100 text-gray-800 border border-gray-200'
    };
    
    const labels = {
      high: 'High',
      medium: 'Medium',
      low: 'Low'
    };
    
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${colors[priority]}`}>
        {labels[priority]}
      </span>
    );
  };

  const handleNewProject = (formData) => {
    const newProject = {
      id: Date.now(),
      name: formData.name,
      description: formData.description,
      status: formData.status,
      priority: formData.priority,
      progress: 0,
      dueDate: formData.dueDate,
      team: [],
      tasks: 0,
      completedTasks: 0
    };
    
    setProjects(prev => [newProject, ...prev]);
    setShowNewProjectModal(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const getDaysUntilDeadline = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const ProjectCard = ({ project }) => {
    const daysLeft = getDaysUntilDeadline(project.deadline);
    const isOverdue = daysLeft < 0;
    const isUrgent = daysLeft <= 7 && daysLeft >= 0;

    return (
      <Card className="hover:shadow-xl transition-all p-0 duration-300 bg-gradient-to-br from-white via-blue-50 to-sky-50 border-l-4 border-l-blue-400 hover:border-l-blue-500">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center">
              <FolderOpen className="h-5 w-5 text-blue-500 mr-2" />
              <h3 className="text-lg font-semibold text-neutral-900">{project.title}</h3>
            </div>
            {getStatusBadge(project.status)}
          </div>
          
          <p className="text-neutral-600 mb-4 line-clamp-2">{project.description}</p>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center text-sm text-neutral-500">
                <User className="h-4 w-4 mr-1" />
                <span>{project.client || 'No client assigned'}</span>
              </div>
              {getPriorityBadge(project.priority)}
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center text-sm text-neutral-500">
                <Calendar className="h-4 w-4 mr-1" />
                <span>Due: {project.deadline}</span>
              </div>
              
              {isOverdue && (
                <div className="flex items-center text-red-600 text-sm">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  <span>Overdue {Math.abs(daysLeft)} days</span>
                </div>
              )}
              
              {isUrgent && !isOverdue && (
                <div className="flex items-center text-accent-600 text-sm">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{daysLeft} days left</span>
                </div>
              )}
            </div>
            
            {/* Progress Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-500">Progress</span>
                <span className="font-medium text-neutral-900">{project.progress}%</span>
              </div>
              <div className="w-full bg-neutral-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-sky-500 h-2 rounded-full transition-all"
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>
            
            {/* Technologies */}
            {project.technologies && project.technologies.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-3">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-neutral-100 text-neutral-700 text-xs rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  const statusCounts = {
    all: projects.length,
    active: projects.filter(p => p.status === 'active').length,
    'on-hold': projects.filter(p => p.status === 'on-hold').length,
    planning: projects.filter(p => p.status === 'planning').length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-gradient-to-r from-blue-50 via-sky-50 to-cyan-50 p-6 rounded-xl border border-blue-200">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-sky-600 bg-clip-text text-transparent">Projects</h1>
          <p className="text-sky-700 mt-1">Manage and track all your projects</p>
        </div>
        
        <Tooltip content="Create a new project">
          <Button 
            onClick={() => setShowNewProjectModal(true)}
            className="flex items-center bg-gradient-to-r cursor-pointer from-blue-500 to-sky-500 hover:from-blue-600 hover:to-sky-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
        </Tooltip>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-neutral-900 shadow-sm"
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'all', label: 'All' },
            { key: 'active', label: 'Active' },
            { key: 'planning', label: 'Planning' },
            { key: 'on-hold', label: 'On Hold' }
          ].map(filterOption => (
            <Tooltip key={filterOption.key} content={`Filter by ${filterOption.label.toLowerCase()} projects`}>
              <button
                onClick={() => setFilter(filterOption.key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  filter === filterOption.key
                    ? 'bg-gradient-to-r from-blue-100 to-sky-100 text-blue-700 border border-blue-200 shadow-md'
                    : 'bg-white text-neutral-600 border border-neutral-200 hover:bg-gradient-to-r hover:from-blue-50 hover:to-sky-50 hover:border-blue-300 shadow-sm'
                }`}
              >
                {filterOption.label}
              </button>
            </Tooltip>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{statusCounts.all}</div>
            <div className="text-blue-100">Total Projects</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{statusCounts.active}</div>
            <div className="text-green-100">Active Projects</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white">
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{statusCounts['on-hold']}</div>
            <div className="text-yellow-100">On Hold</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{statusCounts.planning}</div>
            <div className="text-purple-100">Planning</div>
          </CardContent>
        </Card>
      </div>



      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <FolderOpen className="mx-auto h-12 w-12 text-neutral-400" />
          <h3 className="mt-2 text-sm font-medium text-neutral-900">
            {searchTerm ? 'No projects found' : 'No projects yet'}
          </h3>
          <p className="mt-1 text-sm text-neutral-500">
            {searchTerm ? 'Try adjusting your search terms' : 'Start by creating your first project'}
          </p>
        </div>
      )}

      {/* New Project Modal */}
      <Modal 
        isOpen={showNewProjectModal} 
        onClose={() => setShowNewProjectModal(false)}
        title="Create New Project"
      >
        <Form 
          onSubmit={handleNewProject}
          validation={{
            name: [{ required: true, message: 'Project name is required' }],
            description: [{ required: true, message: 'Description is required' }],
            status: [{ required: true, message: 'Status is required' }],
            priority: [{ required: true, message: 'Priority is required' }],
            dueDate: [{ required: true, message: 'Due date is required' }]
          }}
        >
          <Input
            name="name"
            label="Project Name"
            placeholder="Enter project name"
            required
          />
          
          <Textarea
            name="description"
            label="Description"
            placeholder="Describe your project"
            rows={3}
            required
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              name="status"
              label="Status"
              required
              options={[
                { value: 'planning', label: 'Planning' },
                { value: 'active', label: 'Active' },
                { value: 'on-hold', label: 'On Hold' }
              ]}
            />
            
            <Select
              name="priority"
              label="Priority"
              required
              options={[
                { value: 'low', label: 'Low' },
                { value: 'medium', label: 'Medium' },
                { value: 'high', label: 'High' }
              ]}
            />
          </div>
          
          <Input
            name="dueDate"
            label="Due Date"
            type="date"
            required
          />
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setShowNewProjectModal(false)}
            >
              Cancel
            </Button>
            <SubmitButton>Create Project</SubmitButton>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default Projects;