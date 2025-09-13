import React, { useState, useEffect } from 'react';
import { CheckCircle, Calendar, User, Star, ExternalLink, Search, Filter, Award, TrendingUp, Clock, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, Button, LoadingSpinner, Tooltip, Modal, Form, Input, Select, SubmitButton } from '../components';
import { completedProjectsData } from '../data/mockData';

const CompletedProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [filterBy, setFilterBy] = useState('all');
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  // Simulate data fetching
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setProjects(completedProjectsData);
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleNewProject = (formData) => {
    const newProject = {
      id: Date.now(),
      ...formData,
      completedDate: new Date().toISOString().split('T')[0],
      rating: parseInt(formData.rating)
    };
    setProjects(prev => [newProject, ...prev]);
    setShowNewProjectModal(false);
  };

  const handleEditProject = (formData) => {
    setProjects(prev => prev.map(project => 
      project.id === editingProject.id 
        ? { ...project, ...formData, rating: parseInt(formData.rating) }
        : project
    ));
    setEditingProject(null);
  };

  const handleDeleteProject = (projectId) => {
    setProjects(prev => prev.filter(project => project.id !== projectId));
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  const filteredProjects = projects
    .filter(project => {
      const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.client.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterBy === 'all' || project.category === filterBy;
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.completedDate) - new Date(a.completedDate);
      }
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      if (sortBy === 'name') {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });

  const categories = [...new Set(projects.map(p => p.category))];
  const totalProjects = projects.length;
  const averageRating = projects.reduce((sum, p) => sum + p.rating, 0) / totalProjects;

  const getRatingStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'text-accent-400 fill-current' : 'text-neutral-300'
        }`}
      />
    ));
  };

  const ProjectCard = ({ project }) => (
    <Card className="hover:shadow-md transition-shadow bg-white border-neutral-200">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center flex-1">
            <CheckCircle className="h-5 w-5 text-secondary-500 mr-2" />
            <h3 className="text-lg font-semibold text-neutral-900">{project.title}</h3>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {getRatingStars(project.rating)}
              <span className="ml-2 text-sm text-neutral-600">({project.rating}/5)</span>
            </div>
            <div className="flex items-center gap-1">
              <Tooltip content="Edit project">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setEditingProject(project)}
                  className="h-8 w-8 p-0 hover:bg-neutral-100"
                >
                  <User className="h-4 w-4" />
                </Button>
              </Tooltip>
              <Tooltip content="Delete project">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteProject(project.id)}
                  className="h-8 w-8 p-0 hover:bg-red-100 text-red-600"
                >
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </Tooltip>
            </div>
          </div>
        </div>
        
        <p className="text-neutral-600 mb-4 line-clamp-2">{project.summary}</p>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm text-neutral-500">
              <User className="h-4 w-4 mr-1" />
              <span>{project.client}</span>
            </div>
            <span className="px-2 py-1 bg-primary-100 text-primary-800 text-xs rounded-md font-medium">
              {project.category}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm text-neutral-500">
              <Calendar className="h-4 w-4 mr-1" />
              <span>Completed: {project.completedDate}</span>
            </div>
            <div className="text-sm font-medium text-secondary-600">
              {project.duration}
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
          
          {/* Actions */}
          <div className="flex justify-between items-center pt-3 border-t border-neutral-100">
            <div className="text-sm text-neutral-500">
              Value: <span className="font-medium text-neutral-900">{project.value}</span>
            </div>
            {project.portfolioLink && (
              <Tooltip content="View project">
                <Button variant="ghost" size="sm" className="flex items-center hover:bg-neutral-100">
                  <ExternalLink className="h-4 w-4 mr-1" />
                  View Project
                </Button>
              </Tooltip>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Completed Projects</h1>
          <p className="text-neutral-600 mt-1">Showcase of your completed work and achievements</p>
        </div>
        <Tooltip content="Add new project">
          <Button 
            onClick={() => setShowNewProjectModal(true)}
            className="bg-secondary-600 hover:bg-secondary-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Project
          </Button>
        </Tooltip>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-secondary-500 to-secondary-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">{totalProjects}</div>
                <div className="text-secondary-100">Completed Projects</div>
              </div>
              <CheckCircle className="h-8 w-8 text-secondary-200" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-accent-500 to-accent-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">{averageRating.toFixed(1)}</div>
                <div className="text-accent-100">Average Rating</div>
              </div>
              <Star className="h-8 w-8 text-accent-200" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-primary-500 to-primary-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">{categories.length}</div>
                <div className="text-primary-100">Categories</div>
              </div>
              <Filter className="h-8 w-8 text-primary-200" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-accent-500 to-accent-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">
                  {projects.filter(p => p.rating === 5).length}
                </div>
                <div className="text-accent-100">5-Star Projects</div>
              </div>
              <Award className="h-8 w-8 text-accent-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-md bg-white text-neutral-900 focus:ring-2 focus:ring-secondary-500 focus:border-transparent"
                />
              </div>
            </div>
            
            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-neutral-500" />
              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value)}
                className="border border-neutral-300 rounded-md px-3 py-2 bg-white text-neutral-900 focus:ring-2 focus:ring-secondary-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            
            {/* Sort */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-neutral-500">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-neutral-300 rounded-md px-3 py-2 bg-white text-neutral-900 focus:ring-2 focus:ring-secondary-500 focus:border-transparent"
              >
                <option value="date">Completion Date</option>
                <option value="rating">Rating</option>
                <option value="name">Name</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <CheckCircle className="mx-auto h-12 w-12 text-neutral-400" />
          <h3 className="mt-2 text-sm font-medium text-neutral-900">
            {searchTerm || filterBy !== 'all' 
              ? 'No projects match your search' 
              : 'No completed projects yet'
            }
          </h3>
          <p className="mt-1 text-sm text-neutral-500">
            {searchTerm || filterBy !== 'all'
              ? 'Try adjusting your search or filter criteria'
              : 'Start by adding your first completed project'
            }
          </p>
          {!searchTerm && filterBy === 'all' && (
            <div className="mt-6">
              <Button 
                onClick={() => setShowNewProjectModal(true)}
                className="bg-secondary-600 hover:bg-secondary-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Project
              </Button>
            </div>
          )}
        </div>
      )}

      {/* New Project Modal */}
      <Modal
        isOpen={showNewProjectModal}
        onClose={() => setShowNewProjectModal(false)}
        title="Add New Project"
      >
        <Form onSubmit={handleNewProject}>
          <Input
            name="title"
            label="Project Title"
            placeholder="Enter project title"
            required
          />
          <Input
            name="client"
            label="Client Name"
            placeholder="Enter client name"
            required
          />
          <Input
            name="summary"
            label="Project Summary"
            placeholder="Brief description of the project"
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <Select
              name="category"
              label="Category"
              options={[
                { value: 'web', label: 'Web Development' },
                { value: 'mobile', label: 'Mobile App' },
                { value: 'design', label: 'Design' },
                { value: 'consulting', label: 'Consulting' },
                { value: 'other', label: 'Other' }
              ]}
              required
            />
            <Select
              name="rating"
              label="Client Rating"
              options={[
                { value: '5', label: '5 Stars' },
                { value: '4', label: '4 Stars' },
                { value: '3', label: '3 Stars' },
                { value: '2', label: '2 Stars' },
                { value: '1', label: '1 Star' }
              ]}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
              name="duration"
              label="Duration"
              placeholder="e.g., 2 weeks"
              required
            />
            <Input
              name="value"
              label="Project Value"
              placeholder="e.g., $5,000"
              required
            />
          </div>
          <Input
            name="technologies"
            label="Technologies Used"
            placeholder="React, Node.js, MongoDB (comma separated)"
          />
          <Input
            name="portfolioLink"
            label="Portfolio Link (Optional)"
            placeholder="https://example.com"
          />
          <SubmitButton>Add Project</SubmitButton>
        </Form>
      </Modal>

      {/* Edit Project Modal */}
      <Modal
        isOpen={!!editingProject}
        onClose={() => setEditingProject(null)}
        title="Edit Project"
      >
        {editingProject && (
          <Form onSubmit={handleEditProject} defaultValues={editingProject}>
            <Input
              name="title"
              label="Project Title"
              placeholder="Enter project title"
              required
            />
            <Input
              name="client"
              label="Client Name"
              placeholder="Enter client name"
              required
            />
            <Input
              name="summary"
              label="Project Summary"
              placeholder="Brief description of the project"
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <Select
                name="category"
                label="Category"
                options={[
                  { value: 'web', label: 'Web Development' },
                  { value: 'mobile', label: 'Mobile App' },
                  { value: 'design', label: 'Design' },
                  { value: 'consulting', label: 'Consulting' },
                  { value: 'other', label: 'Other' }
                ]}
                required
              />
              <Select
                name="rating"
                label="Client Rating"
                options={[
                  { value: '5', label: '5 Stars' },
                  { value: '4', label: '4 Stars' },
                  { value: '3', label: '3 Stars' },
                  { value: '2', label: '2 Stars' },
                  { value: '1', label: '1 Star' }
                ]}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input
                name="duration"
                label="Duration"
                placeholder="e.g., 2 weeks"
                required
              />
              <Input
                name="value"
                label="Project Value"
                placeholder="e.g., $5,000"
                required
              />
            </div>
            <Input
              name="technologies"
              label="Technologies Used"
              placeholder="React, Node.js, MongoDB (comma separated)"
            />
            <Input
              name="portfolioLink"
              label="Portfolio Link (Optional)"
              placeholder="https://example.com"
            />
            <SubmitButton>Update Project</SubmitButton>
          </Form>
        )}
      </Modal>
    </div>
  );
};

export default CompletedProjects;