import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import StatsCard from '../components/StatsCard';
import ProjectCard from '../components/ProjectCard';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const performanceData = [
    { name: 'Lun', taches: 12, terminees: 8 },
    { name: 'Mar', taches: 19, terminees: 15 },
    { name: 'Mer', taches: 15, terminees: 12 },
    { name: 'Jeu', taches: 22, terminees: 18 },
    { name: 'Ven', taches: 18, terminees: 16 },
    { name: 'Sam', taches: 8, terminees: 7 },
    { name: 'Dim', taches: 5, terminees: 4 }
  ];

  const projectStatusData = [
    { name: 'En cours', value: 35, color: '#3b82f6' },
    { name: 'Terminés', value: 45, color: '#10b981' },
    { name: 'En attente', value: 15, color: '#f59e0b' },
    { name: 'Bloqués', value: 5, color: '#ef4444' }
  ];

  const teamProductivityData = [
    { name: 'Jan', projets: 12 },
    { name: 'Fév', projets: 19 },
    { name: 'Mar', projets: 15 },
    { name: 'Avr', projets: 28 },
    { name: 'Mai', projets: 32 },
    { name: 'Juin', projets: 38 }
  ];

  const recentProjects = [
    {
      title: 'Refonte Site E-commerce',
      description: 'Migration complète vers une nouvelle architecture moderne',
      progress: 78,
      members: 8,
      tasks: 24,
      color: 'bg-gradient-to-br from-blue-500 to-cyan-400'
    },
    {
      title: 'Application Mobile CRM',
      description: 'Développement d\'une app native pour la gestion client',
      progress: 45,
      members: 6,
      tasks: 18,
      color: 'bg-gradient-to-br from-purple-500 to-pink-400'
    },
    {
      title: 'Dashboard Analytics',
      description: 'Interface d\'analyse de données en temps réel',
      progress: 92,
      members: 4,
      tasks: 12,
      color: 'bg-gradient-to-br from-green-500 to-emerald-400'
    },
    {
      title: 'API Gateway Microservices',
      description: 'Architecture de microservices pour l\'entreprise',
      progress: 34,
      members: 10,
      tasks: 32,
      color: 'bg-gradient-to-br from-orange-500 to-yellow-400'
    }
  ];

  const recentActivities = [
    { user: 'Sophie Martin', action: 'a terminé la tâche', task: 'Intégration API paiement', time: 'Il y a 5 min', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { user: 'Thomas Dubois', action: 'a ajouté un commentaire sur', task: 'Design mobile app', time: 'Il y a 12 min', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    { user: 'Marie Leclerc', action: 'a créé un nouveau projet', task: 'Plateforme E-learning', time: 'Il y a 25 min', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    { user: 'Lucas Bernard', action: 'a assigné une tâche à', task: 'Emma Petit', time: 'Il y a 1h', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' }
  ];

  const upcomingDeadlines = [
    { project: 'Site E-commerce', task: 'Tests utilisateurs', date: 'Aujourd\'hui', priority: 'high' },
    { project: 'App Mobile CRM', task: 'Livraison V1', date: 'Demain', priority: 'high' },
    { project: 'Dashboard Analytics', task: 'Review code', date: '3 jours', priority: 'medium' },
    { project: 'API Gateway', task: 'Documentation', date: '5 jours', priority: 'low' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 pt-20 sm:pt-24 pb-8 sm:pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 sm:mb-8"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-2 sm:mb-3">
            Tableau de bord
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            Bienvenue sur votre espace de gestion de projets
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <StatsCard
            title="Projets actifs"
            value={24}
            icon={
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            }
            trend="+12% ce mois"
            trendUp={true}
            delay={0}
          />
          <StatsCard
            title="Tâches terminées"
            value={156}
            icon={
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            trend="+8% ce mois"
            trendUp={true}
            delay={0.1}
          />
          <StatsCard
            title="Membres actifs"
            value={42}
            icon={
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            }
            trend="+5 nouveaux"
            trendUp={true}
            delay={0.2}
          />
          <StatsCard
            title="Taux de réussite"
            value="94%"
            icon={
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            }
            trend="+2% vs mois dernier"
            trendUp={true}
            delay={0.3}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2 bg-white rounded-2xl p-4 sm:p-6 shadow-xl"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-0">Performance de l&apos;équipe</h2>
              <div className="flex space-x-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab('overview')}
                  className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-300 ${
                    activeTab === 'overview'
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Vue d&apos;ensemble
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab('details')}
                  className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-300 ${
                    activeTab === 'details'
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Détails
                </motion.button>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorTaches" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
                  </linearGradient>
                  <linearGradient id="colorTerminees" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="taches"
                  name="Tâches créées"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#colorTaches)"
                  strokeWidth={3}
                />
                <Area
                  type="monotone"
                  dataKey="terminees"
                  name="Tâches terminées"
                  stroke="#10b981"
                  fillOpacity={1}
                  fill="url(#colorTerminees)"
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white rounded-2xl p-4 sm:p-6 shadow-xl"
          >
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Statut des projets</h2>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={projectStatusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  animationBegin={500}
                  animationDuration={1000}
                >
                  {projectStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white rounded-2xl p-4 sm:p-6 shadow-xl mb-6 sm:mb-8"
        >
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Évolution des projets</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={teamProductivityData}>
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.9} />
                  <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.9} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" style={{ fontSize: '12px' }} />
              <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                }}
              />
              <Bar dataKey="projets" name="Projets complétés" fill="url(#barGradient)" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Projets récents</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {recentProjects.map((project, index) => (
                <ProjectCard key={index} {...project} delay={0.8 + index * 0.1} />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-white rounded-2xl p-4 sm:p-6 shadow-xl"
          >
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Activité récente</h2>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                  whileHover={{ x: 5, backgroundColor: '#f9fafb' }}
                  className="flex items-start space-x-3 p-3 rounded-xl transition-all duration-300"
                >
                  <motion.img
                    whileHover={{ scale: 1.2 }}
                    src={activity.avatar}
                    alt={activity.user}
                    className="w-10 h-10 rounded-full object-cover shadow-md"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">
                      <span className="font-bold">{activity.user}</span> {activity.action}{' '}
                      <span className="font-semibold text-blue-600">{activity.task}</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-4 sm:p-6 shadow-xl border-2 border-orange-200"
        >
          <div className="flex items-center space-x-3 mb-4 sm:mb-6">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">Échéances à venir</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {upcomingDeadlines.map((deadline, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.1 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`bg-white rounded-xl p-4 shadow-lg border-l-4 ${
                  deadline.priority === 'high'
                    ? 'border-red-500'
                    : deadline.priority === 'medium'
                    ? 'border-orange-500'
                    : 'border-blue-500'
                }`}
              >
                <h3 className="font-bold text-gray-900 text-sm mb-1">{deadline.project}</h3>
                <p className="text-xs text-gray-600 mb-2">{deadline.task}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-700">{deadline.date}</span>
                  <span
                    className={`px-2 py-1 text-xs font-bold rounded-full ${
                      deadline.priority === 'high'
                        ? 'bg-red-100 text-red-700'
                        : deadline.priority === 'medium'
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {deadline.priority === 'high' ? 'Urgent' : deadline.priority === 'medium' ? 'Moyen' : 'Bas'}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
