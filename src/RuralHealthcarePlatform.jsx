import React, { useState, useEffect } from 'react';
import { 
  User, 
  Calendar, 
  Activity, 
  Bell, 
  Video, 
  FileText, 
  MapPin, 
  Clock, 
  Phone,
  Heart,
  Brain,
  Thermometer,
  Stethoscope,
  AlertCircle,
  CheckCircle,
  Star,
  Shield,
  Users,
  TrendingUp,
  Pill,
  Settings,
  Search,
  Filter,
  Plus,
  Download,
  Upload,
  Sparkles,
  Zap,
  Globe,
  Award,
  Target,
  Wifi,
  Layers,
  ArrowRight,
  PlayCircle,
  ChevronRight
} from 'lucide-react';

const RuralHealthcarePlatform = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [userType, setUserType] = useState('patient');
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [diagnosisResult, setDiagnosisResult] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const [appointments, setAppointments] = useState([
    {
      id: 1,
      doctorName: 'Dr. Sarah Wilson',
      specialty: 'General Medicine',
      date: '2025-09-12',
      time: '10:00 AM',
      status: 'confirmed',
      type: 'video',
      rating: 4.8
    },
    {
      id: 2,
      doctorName: 'Dr. Michael Chen',
      specialty: 'Cardiology',
      date: '2025-09-15',
      time: '2:30 PM',
      status: 'pending',
      type: 'video',
      rating: 4.9
    }
  ]);

  const commonSymptoms = [
    { id: 'fever', name: 'Fever', category: 'general', severity: 'medium', icon: '🌡️' },
    { id: 'cough', name: 'Persistent Cough', category: 'respiratory', severity: 'medium', icon: '🫁' },
    { id: 'headache', name: 'Severe Headache', category: 'neurological', severity: 'low', icon: '🧠' },
    { id: 'chest_pain', name: 'Chest Pain', category: 'cardiac', severity: 'high', icon: '💔' },
    { id: 'shortness_breath', name: 'Difficulty Breathing', category: 'respiratory', severity: 'high', icon: '😮‍💨' },
    { id: 'stomach_pain', name: 'Abdominal Pain', category: 'gastro', severity: 'medium', icon: '🤢' },
    { id: 'nausea', name: 'Nausea & Vomiting', category: 'gastro', severity: 'low', icon: '🤮' },
    { id: 'dizziness', name: 'Dizziness', category: 'neurological', severity: 'medium', icon: '😵‍💫' },
    { id: 'fatigue', name: 'Extreme Fatigue', category: 'general', severity: 'low', icon: '😴' },
    { id: 'joint_pain', name: 'Joint Pain', category: 'musculoskeletal', severity: 'low', icon: '🦴' }
  ];

  const doctors = [
    {
      id: 1,
      name: 'Dr. Sarah Wilson',
      specialty: 'General Medicine',
      rating: 4.8,
      experience: '8 years',
      location: 'Rural Health Center, District Hospital',
      available: true,
      nextSlot: '10:00 AM Today',
      consultationFee: 200,
      patientsServed: 1250,
      languages: ['English', 'Local Language'],
      avatar: 'bg-gradient-to-br from-pink-400 to-purple-600'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialty: 'Cardiology',
      rating: 4.9,
      experience: '12 years',
      location: 'Cardiology Department, Regional Hospital',
      available: true,
      nextSlot: '2:30 PM Today',
      consultationFee: 500,
      patientsServed: 890,
      languages: ['English'],
      avatar: 'bg-gradient-to-br from-blue-400 to-cyan-600'
    },
    {
      id: 3,
      name: 'Dr. Priya Patel',
      specialty: 'Pediatrics',
      rating: 4.7,
      experience: '6 years',
      location: 'Children\'s Ward, Community Hospital',
      available: false,
      nextSlot: '9:00 AM Tomorrow',
      consultationFee: 300,
      patientsServed: 670,
      languages: ['English', 'Local Language'],
      avatar: 'bg-gradient-to-br from-green-400 to-teal-600'
    },
    {
      id: 4,
      name: 'Dr. James Rodriguez',
      specialty: 'Emergency Medicine',
      rating: 4.9,
      experience: '10 years',
      location: 'Emergency Department',
      available: true,
      nextSlot: 'Available Now',
      consultationFee: 400,
      patientsServed: 2100,
      languages: ['English', 'Spanish'],
      avatar: 'bg-gradient-to-br from-orange-400 to-red-600'
    }
  ];

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const analyzeSymptoms = async () => {
    if (selectedSymptoms.length === 0) {
      alert('Please select at least one symptom to continue');
      return;
    }

    setIsLoading(true);

    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 2000));

    let possibleConditions = [];
    let recommendedSpecialty = 'General Medicine';
    let urgencyLevel = 'low';
    let recommendations = [];

    if (selectedSymptoms.includes('chest_pain') || selectedSymptoms.includes('shortness_breath')) {
      possibleConditions = ['Cardiovascular Disease', 'Respiratory Infection', 'Panic Disorder'];
      recommendedSpecialty = 'Cardiology';
      urgencyLevel = 'high';
      recommendations = ['Seek immediate medical attention', 'Avoid physical exertion', 'Monitor symptoms closely'];
    } else if (selectedSymptoms.includes('fever') && selectedSymptoms.includes('cough')) {
      possibleConditions = ['Viral Infection', 'Bacterial Infection', 'Respiratory Tract Infection'];
      recommendedSpecialty = 'General Medicine';
      urgencyLevel = 'medium';
      recommendations = ['Rest and hydration', 'Monitor temperature', 'Isolate if contagious'];
    } else if (selectedSymptoms.includes('headache') && selectedSymptoms.includes('dizziness')) {
      possibleConditions = ['Migraine', 'Hypertension', 'Dehydration', 'Neurological Condition'];
      recommendedSpecialty = 'Neurology';
      urgencyLevel = 'medium';
      recommendations = ['Stay hydrated', 'Rest in dark room', 'Monitor blood pressure'];
    } else {
      possibleConditions = ['Common Cold', 'Stress-related Symptoms', 'Minor Illness'];
      recommendedSpecialty = 'General Medicine';
      urgencyLevel = 'low';
      recommendations = ['Rest and recovery', 'Stay hydrated', 'Monitor symptoms'];
    }

    setDiagnosisResult({
      conditions: possibleConditions,
      specialty: recommendedSpecialty,
      urgency: urgencyLevel,
      confidence: Math.floor(Math.random() * 15) + 80,
      recommendations: recommendations
    });

    setIsLoading(false);
  };

  const toggleSymptom = (symptomId) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptomId) 
        ? prev.filter(s => s !== symptomId)
        : [...prev, symptomId]
    );
  };

  const bookAppointment = (doctorId, slot) => {
    const doctor = doctors.find(d => d.id === doctorId);
    const newAppointment = {
      id: appointments.length + 1,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      date: '2025-09-12',
      time: slot,
      status: 'pending',
      type: 'video',
      rating: doctor.rating
    };
    setAppointments([...appointments, newAppointment]);
    alert('Appointment booked successfully! You will receive a confirmation shortly.');
  };

  const DashboardView = () => (
    <div className="space-y-8">
      {/* Floating Particles Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-200 rounded-full opacity-20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${10 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      {/* Hero Section with Glassmorphism */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-cyan-600/20 backdrop-blur-xl rounded-3xl"></div>
        <div 
          className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-3xl"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(99, 102, 241, 0.1) 0%, transparent 50%)`
          }}
        ></div>
        
        <div className="relative backdrop-blur-md bg-white/10 border border-white/20 p-8 rounded-3xl shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl">
                    <Heart className="h-8 w-8 text-white animate-pulse" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center animate-bounce">
                    <Sparkles className="h-3 w-3 text-white" />
                  </div>
                </div>
                <div>
                  <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                    Welcome to Rural Healthcare
                  </h2>
                  <p className="text-xl text-gray-600 font-medium mt-2">
                    AI-Powered Medical Care for Rural Communities
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="backdrop-blur-sm bg-white/20 border border-white/30 p-4 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-600 rounded-lg flex items-center justify-center">
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-800">50,000+</p>
                      <p className="text-gray-600 text-sm">Patients Served</p>
                    </div>
                  </div>
                </div>
                
                <div className="backdrop-blur-sm bg-white/20 border border-white/30 p-4 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-lg flex items-center justify-center">
                      <Stethoscope className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-800">200+</p>
                      <p className="text-gray-600 text-sm">Qualified Doctors</p>
                    </div>
                  </div>
                </div>
                
                <div className="backdrop-blur-sm bg-white/20 border border-white/30 p-4 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-600 rounded-lg flex items-center justify-center">
                      <Award className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-800">95%</p>
                      <p className="text-gray-600 text-sm">Success Rate</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="hidden lg:block relative">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-400/30 to-purple-600/30 rounded-full backdrop-blur-sm flex items-center justify-center animate-pulse">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-700 rounded-full flex items-center justify-center shadow-xl">
                  <PlayCircle className="h-12 w-12 text-white" />
                </div>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400/20 to-purple-600/20 rounded-full blur-xl animate-spin-slow"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Quick Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          onClick={() => setCurrentView('symptoms')}
          className="group relative overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:-rotate-1"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative backdrop-blur-sm bg-red-500/90 text-white p-8 rounded-2xl border border-red-300/30 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <Brain className="h-12 w-12 animate-pulse" />
              <Sparkles className="h-6 w-6 opacity-70 animate-bounce" />
            </div>
            <h3 className="font-bold text-xl mb-3">AI Symptom Checker</h3>
            <p className="text-red-100 text-sm mb-4">Get instant AI-powered health insights using advanced machine learning</p>
            <div className="flex items-center justify-between">
              <span className="text-xs bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                Advanced ML Algorithm
              </span>
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>

        <div
          onClick={() => setCurrentView('appointments')}
          className="group relative overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:rotate-1"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative backdrop-blur-sm bg-blue-500/90 text-white p-8 rounded-2xl border border-blue-300/30 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <Video className="h-12 w-12 animate-pulse" />
              <Wifi className="h-6 w-6 opacity-70 animate-bounce" />
            </div>
            <h3 className="font-bold text-xl mb-3">Video Consultation</h3>
            <p className="text-blue-100 text-sm mb-4">Connect with specialists instantly through secure video calls</p>
            <div className="flex items-center justify-between">
              <span className="text-xs bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                24/7 Available
              </span>
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>

        <div
          onClick={() => setCurrentView('records')}
          className="group relative overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:-rotate-1"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative backdrop-blur-sm bg-green-500/90 text-white p-8 rounded-2xl border border-green-300/30 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <FileText className="h-12 w-12 animate-pulse" />
              <Shield className="h-6 w-6 opacity-70 animate-bounce" />
            </div>
            <h3 className="font-bold text-xl mb-3">Health Records</h3>
            <p className="text-green-100 text-sm mb-4">Secure digital health history with blockchain technology</p>
            <div className="flex items-center justify-between">
              <span className="text-xs bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                Blockchain Secured
              </span>
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>

        <div
          onClick={() => setCurrentView('emergency')}
          className="group relative overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:rotate-1"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
          <div className="relative backdrop-blur-sm bg-orange-500/90 text-white p-8 rounded-2xl border border-orange-300/30 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <Phone className="h-12 w-12 animate-bounce" />
              <Zap className="h-6 w-6 opacity-70 animate-pulse" />
            </div>
            <h3 className="font-bold text-xl mb-3">Emergency Care</h3>
            <p className="text-orange-100 text-sm mb-4">Immediate medical assistance available round the clock</p>
            <div className="flex items-center justify-between">
              <span className="text-xs bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 animate-pulse">
                24/7 Emergency
              </span>
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* Modern Health Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-indigo-600/20 rounded-2xl blur"></div>
          <div className="relative backdrop-blur-sm bg-white/80 border border-white/30 p-8 rounded-2xl shadow-xl transform transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h4 className="text-gray-500 text-sm font-medium mb-2">This Month</h4>
                <p className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">12</p>
                <p className="text-gray-600 font-medium">Consultations</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Calendar className="h-8 w-8 text-white" />
              </div>
            </div>
            <div className="flex items-center text-green-600 font-medium">
              <TrendingUp className="h-5 w-5 mr-2 animate-bounce" />
              <span>+25% from last month</span>
            </div>
          </div>
        </div>

        <div className="group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-emerald-600/20 rounded-2xl blur"></div>
          <div className="relative backdrop-blur-sm bg-white/80 border border-white/30 p-8 rounded-2xl shadow-xl transform transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h4 className="text-gray-500 text-sm font-medium mb-2">Health Score</h4>
                <p className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">87</p>
                <p className="text-gray-600 font-medium">out of 100</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Heart className="h-8 w-8 text-white animate-pulse" />
              </div>
            </div>
            <div className="flex items-center text-green-600 font-medium">
              <CheckCircle className="h-5 w-5 mr-2" />
              <span>Excellent condition</span>
            </div>
          </div>
        </div>

        <div className="group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-pink-600/20 rounded-2xl blur"></div>
          <div className="relative backdrop-blur-sm bg-white/80 border border-white/30 p-8 rounded-2xl shadow-xl transform transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h4 className="text-gray-500 text-sm font-medium mb-2">Medications</h4>
                <p className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">3</p>
                <p className="text-gray-600 font-medium">Active</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Pill className="h-8 w-8 text-white" />
              </div>
            </div>
            <div className="flex items-center text-blue-600 font-medium">
              <Target className="h-5 w-5 mr-2 animate-spin-slow" />
              <span>2 due today</span>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Recent Activities */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-white/50 rounded-2xl blur"></div>
        <div className="relative backdrop-blur-sm bg-white/90 border border-white/40 rounded-2xl shadow-xl">
          <div className="p-8 border-b border-gray-100">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent flex items-center">
              <Activity className="h-7 w-7 mr-3 text-blue-600 animate-pulse" />
              Recent Health Activities
              <Sparkles className="h-5 w-5 ml-3 text-purple-500 animate-bounce" />
            </h3>
          </div>
          <div className="divide-y divide-gray-100">
            {appointments.slice(0, 3).map((apt, index) => (
              <div key={apt.id} className="p-8 hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-purple-50/50 transition-all duration-300 group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <div className="relative">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                        <Video className="h-8 w-8 text-white" />
                      </div>
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-gray-900 mb-1">{apt.doctorName}</h4>
                      <p className="text-gray-600 font-medium">{apt.specialty} • Video Consultation</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="text-sm text-gray-500 flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {apt.time}
                        </span>
                        <span className="text-sm text-gray-500 flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {apt.date}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right space-y-3">
                    <div className="flex items-center space-x-2">
                      <Star className="h-5 w-5 text-yellow-400 fill-current" />
                      <span className="font-bold text-gray-900">{apt.rating}</span>
                    </div>
                    <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 text-sm font-medium">
                      Join Call
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const SymptomCheckerView = () => (
    <div className="space-y-8">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-600 rounded-full opacity-20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${8 + Math.random() * 8}s`
            }}
          />
        ))}
      </div>

      {/* Enhanced Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-indigo-500/20 rounded-3xl blur"></div>
        <div className="relative backdrop-blur-md bg-white/90 border border-white/40 p-10 rounded-3xl shadow-2xl">
          <div className="text-center space-y-6">
            <div className="relative inline-block">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-600 rounded-3xl flex items-center justify-center shadow-2xl transform rotate-3 hover:rotate-6 transition-transform duration-300">
                <Brain className="h-12 w-12 text-white animate-pulse" />
              </div>
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center animate-bounce">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div className="absolute -inset-6 bg-gradient-to-r from-purple-400/30 to-pink-600/30 rounded-full blur-xl animate-pulse"></div>
            </div>
            
            <div>
              <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent mb-4">
                AI-Powered Symptom Analysis
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Advanced machine learning technology analyzes your symptoms and provides preliminary health insights with 
                <span className="font-semibold text-purple-600"> 95% accuracy</span>
              </p>
            </div>

            <div className="flex justify-center space-x-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-2">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <p className="text-sm font-medium text-gray-600">Instant Results</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-2">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <p className="text-sm font-medium text-gray-600">HIPAA Compliant</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-2">
                  <Globe className="h-6 w-6 text-white" />
                </div>
                <p className="text-sm font-medium text-gray-600">24/7 Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Symptom Selection */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-white/50 rounded-2xl blur"></div>
        <div className="relative backdrop-blur-sm bg-white/95 border border-white/50 p-8 rounded-2xl shadow-xl">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2 flex items-center">
              <Target className="h-7 w-7 mr-3 text-purple-600" />
              Select Your Symptoms
            </h3>
            <p className="text-gray-600">Choose all symptoms you're currently experiencing. Our AI will analyze patterns and provide insights.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {commonSymptoms.map(symptom => (
              <button
                key={symptom.id}
                onClick={() => toggleSymptom(symptom.id)}
                className={`group relative overflow-hidden p-6 text-left border-2 rounded-2xl transition-all duration-300 transform hover:scale-105 ${
                  selectedSymptoms.includes(symptom.id)
                    ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-pink-50 shadow-lg scale-105'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-gradient-to-br hover:from-gray-50 hover:to-purple-50 hover:shadow-md'
                }`}
              >
                {selectedSymptoms.includes(symptom.id) && (
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-2xl animate-pulse"></div>
                )}
                
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-2xl">{symptom.icon}</div>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <div className={`w-3 h-3 rounded-full ${
                          symptom.severity === 'high' ? 'bg-red-500 animate-pulse' :
                          symptom.severity === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                        }`}></div>
                        <span className="font-semibold text-gray-900">{symptom.name}</span>
                      </div>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                        {symptom.category}
                      </span>
                    </div>
                  </div>
                  {selectedSymptoms.includes(symptom.id) && (
                    <CheckCircle className="h-6 w-6 text-purple-600 animate-bounce" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced Analyze Button */}
      <div className="text-center">
        <button
          onClick={analyzeSymptoms}
          disabled={selectedSymptoms.length === 0 || isLoading}
          className={`group relative overflow-hidden inline-flex items-center px-12 py-6 rounded-2xl font-bold text-xl transition-all duration-300 transform ${
            selectedSymptoms.length > 0 && !isLoading
              ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 text-white hover:shadow-2xl hover:scale-105 hover:-translate-y-1'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {selectedSymptoms.length > 0 && !isLoading && (
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 blur opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
          )}
          
          <div className="relative flex items-center space-x-4">
            {isLoading ? (
              <>
                <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Analyzing Symptoms...</span>
              </>
            ) : (
              <>
                <Brain className="h-8 w-8 animate-pulse" />
                <span>Analyze with AI ({selectedSymptoms.length} symptoms selected)</span>
                <ArrowRight className="h-6 w-6 transform group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </div>
        </button>
        
        {selectedSymptoms.length > 0 && (
          <p className="mt-4 text-gray-600 text-sm">
            Selected symptoms will be processed using advanced neural networks
          </p>
        )}
      </div>

      {/* Enhanced AI Analysis Results */}
      {diagnosisResult && (
        <div className="relative overflow-hidden animate-fadeIn">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-3xl blur"></div>
          <div className="relative backdrop-blur-md bg-white/95 border border-white/50 rounded-3xl shadow-2xl overflow-hidden">
            <div className="relative bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 text-white p-8">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400/30 to-cyan-400/30 animate-pulse"></div>
              <div className="relative flex items-center justify-between">
                <div>
                  <h3 className="text-3xl font-bold flex items-center mb-3">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                      <AlertCircle className="h-6 w-6 animate-pulse" />
                    </div>
                    AI Analysis Complete
                  </h3>
                  <div className="flex items-center space-x-6 text-indigo-100">
                    <span className="flex items-center">
                      <Target className="h-4 w-4 mr-2" />
                      Confidence: {diagnosisResult.confidence}%
                    </span>
                    <span className="flex items-center">
                      <Zap className="h-4 w-4 mr-2" />
                      Generated in 0.3 seconds
                    </span>
                    <span className="flex items-center">
                      <Brain className="h-4 w-4 mr-2" />
                      Neural Network Analysis
                    </span>
                  </div>
                </div>
                <div className="hidden md:block">
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <Sparkles className="h-8 w-8 animate-spin-slow" />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 space-y-8">
              {/* Enhanced Urgency Level */}
              <div className={`relative overflow-hidden p-6 rounded-2xl border-l-8 shadow-lg ${
                diagnosisResult.urgency === 'high' 
                  ? 'bg-gradient-to-r from-red-50 to-pink-50 border-red-500' :
                diagnosisResult.urgency === 'medium' 
                  ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-500' :
                  'bg-gradient-to-r from-green-50 to-emerald-50 border-green-500'
              }`}>
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    diagnosisResult.urgency === 'high' ? 'bg-red-500 animate-pulse' :
                    diagnosisResult.urgency === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                  }`}>
                    {diagnosisResult.urgency === 'high' ? '🚨' :
                     diagnosisResult.urgency === 'medium' ? '⚠️' : '✅'}
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-2">
                      {diagnosisResult.urgency === 'high' ? 'High Priority - Immediate Attention Required' :
                       diagnosisResult.urgency === 'medium' ? 'Medium Priority - Schedule Consultation Soon' :
                       'Low Priority - Monitor and Rest'}
                    </h4>
                    <p className="text-gray-700">
                      {diagnosisResult.urgency === 'high' 
                        ? 'Your symptoms require immediate medical attention. Please consult a healthcare provider right away.'
                        : diagnosisResult.urgency === 'medium'
                        ? 'Schedule an appointment with a healthcare provider within the next few days.'
                        : 'Monitor your symptoms and seek care if they persist or worsen.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Enhanced Possible Conditions */}
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-gray-900 flex items-center">
                  <Layers className="h-6 w-6 mr-3 text-indigo-600" />
                  Possible Conditions
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {diagnosisResult.conditions.map((condition, index) => (
                    <div key={index} className="group relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 rounded-xl blur"></div>
                      <div className="relative backdrop-blur-sm bg-blue-50/80 border border-blue-200/50 p-4 rounded-xl shadow-sm transform transition-all duration-300 hover:scale-105">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">{index + 1}</span>
                          </div>
                          <span className="font-semibold text-blue-900">{condition}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enhanced Recommended Specialist */}
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-gray-900 flex items-center">
                  <Stethoscope className="h-6 w-6 mr-3 text-purple-600" />
                  Recommended Specialist
                </h4>
                <div className="relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-400/10 to-purple-400/10 rounded-2xl blur"></div>
                  <div className="relative backdrop-blur-sm bg-indigo-50/80 border border-indigo-200/50 p-6 rounded-2xl shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-indigo-900 mb-2">{diagnosisResult.specialty}</p>
                        <p className="text-indigo-700">
                          Based on your symptoms, consultation with this specialist is recommended
                        </p>
                      </div>
                      <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center">
                        <User className="h-8 w-8 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced AI Recommendations */}
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-gray-900 flex items-center">
                  <Brain className="h-6 w-6 mr-3 text-green-600" />
                  AI Recommendations
                </h4>
                <div className="space-y-3">
                  {diagnosisResult.recommendations.map((rec, index) => (
                    <div key={index} className="group flex items-start space-x-4 p-4 rounded-xl hover:bg-green-50/50 transition-colors duration-300">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-gray-700 font-medium">{rec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enhanced Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setCurrentView('appointments')}
                  className="group relative overflow-hidden flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-8 rounded-xl font-bold text-lg transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 blur opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                  <div className="relative flex items-center justify-center space-x-3">
                    <Video className="h-6 w-6" />
                    <span>Book Appointment with {diagnosisResult.specialty}</span>
                    <ArrowRight className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
                
                <button
                  onClick={() => setCurrentView('emergency')}
                  className={`group relative overflow-hidden flex-1 py-4 px-8 rounded-xl font-bold text-lg transition-all duration-300 transform hover:-translate-y-1 ${
                    diagnosisResult.urgency === 'high'
                      ? 'bg-gradient-to-r from-red-600 to-pink-600 text-white hover:shadow-xl'
                      : 'border-2 border-red-200 text-red-600 hover:bg-red-50 hover:shadow-lg'
                  }`}
                >
                  {diagnosisResult.urgency === 'high' && (
                    <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-pink-400 blur opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                  )}
                  <div className="relative flex items-center justify-center space-x-3">
                    <Phone className="h-6 w-6" />
                    <span>Emergency Care</span>
                    <Zap className="h-5 w-5 animate-pulse" />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const AppointmentsView = () => (
    <div className="space-y-8">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-4 h-4 bg-gradient-to-r from-blue-400 to-cyan-600 rounded-full opacity-15 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${10 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      {/* Enhanced Header with Search */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-cyan-500/20 to-teal-500/20 rounded-3xl blur"></div>
        <div className="relative backdrop-blur-md bg-white/90 border border-white/50 p-8 rounded-3xl shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-6 lg:space-y-0">
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-xl transform rotate-3 hover:rotate-6 transition-transform duration-300">
                  <Video className="h-8 w-8 text-white animate-pulse" />
                </div>
                <div>
                  <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
                    Find Healthcare Specialists
                  </h2>
                  <p className="text-lg text-gray-600 mt-1">Connect with qualified doctors through secure video consultations</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">Verified Doctors</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-lg flex items-center justify-center">
                    <Shield className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">Secure Platform</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-lg flex items-center justify-center">
                    <Clock className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">24/7 Available</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="h-6 w-6 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search doctors, specialties..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 pr-6 py-4 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 w-80 bg-white/80 backdrop-blur-sm shadow-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl blur opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
                <button className="flex items-center px-6 py-4 border border-gray-200 rounded-2xl hover:bg-gray-50 transition-all duration-300 bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl">
                  <Filter className="h-5 w-5 mr-2 text-gray-600" />
                  <span className="font-medium">Filters</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Available Doctors Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {doctors.filter(doctor => 
          doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase())
        ).map(doctor => (
          <div key={doctor.id} className="group relative overflow-hidden transform transition-all duration-500 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-100/50 to-white/50 rounded-3xl blur"></div>
            <div className="relative backdrop-blur-sm bg-white/95 border border-white/60 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500">
              <div className="p-8">
                {/* Enhanced Doctor Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-6">
                    <div className="relative">
                      <div className={`w-20 h-20 ${doctor.avatar} rounded-2xl flex items-center justify-center shadow-xl`}>
                        <User className="h-10 w-10 text-white" />
                      </div>
                      <div className={`absolute -top-2 -right-2 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center shadow-lg ${
                        doctor.available ? 'bg-green-400 animate-pulse' : 'bg-red-400'
                      }`}>
                        <div className="w-3 h-3 bg-white rounded-full"></div>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{doctor.name}</h3>
                      <p className="text-blue-600 font-semibold text-lg">{doctor.specialty}</p>
                      <p className="text-gray-500 flex items-center mt-1">
                        <Award className="h-4 w-4 mr-2" />
                        {doctor.experience} experience
                      </p>
                    </div>
                  </div>
                  <div className={`px-4 py-2 rounded-full text-sm font-bold shadow-lg ${
                    doctor.available 
                      ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white animate-pulse' 
                      : 'bg-gradient-to-r from-red-400 to-pink-500 text-white'
                  }`}>
                    {doctor.available ? 'Available Now' : 'Busy'}
                  </div>
                </div>

                {/* Enhanced Doctor Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl border border-yellow-200/50">
                    <div className="flex items-center justify-center mb-2">
                      <Star className="h-6 w-6 text-yellow-500 fill-current mr-1" />
                      <span className="text-xl font-bold text-gray-900">{doctor.rating}</span>
                    </div>
                    <p className="text-xs text-gray-600 font-medium">Patient Rating</p>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200/50">
                    <p className="text-xl font-bold text-gray-900 mb-1">{doctor.patientsServed}</p>
                    <p className="text-xs text-gray-600 font-medium">Patients Served</p>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200/50">
                    <p className="text-xl font-bold text-gray-900 mb-1">₹{doctor.consultationFee}</p>
                    <p className="text-xs text-gray-600 font-medium">Consultation Fee</p>
                  </div>
                </div>

                {/* Enhanced Doctor Details */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center text-gray-600">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-500 rounded-xl flex items-center justify-center mr-4">
                      <MapPin className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-medium">{doctor.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-xl flex items-center justify-center mr-4">
                      <Clock className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-medium">Next Available: {doctor.nextSlot}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-teal-500 rounded-xl flex items-center justify-center mr-4">
                      <Globe className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-medium">Languages: {doctor.languages.join(', ')}</span>
                  </div>
                </div>

                {/* Enhanced Action Buttons */}
                <div className="flex space-x-4">
                  <button
                    onClick={() => bookAppointment(doctor.id, doctor.nextSlot)}
                    disabled={!doctor.available}
                    className={`group relative overflow-hidden flex-1 py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:-translate-y-1 ${
                      doctor.available
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:shadow-xl'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {doctor.available && (
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 blur opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                    )}
                    <div className="relative flex items-center justify-center space-x-3">
                      <Video className="h-6 w-6" />
                      <span>{doctor.available ? 'Book Video Call' : 'Not Available'}</span>
                      {doctor.available && <ArrowRight className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" />}
                    </div>
                  </button>
                  
                  <button className="group relative w-16 h-16 border-2 border-gray-200 rounded-2xl hover:bg-gradient-to-r hover:from-pink-50 hover:to-red-50 hover:border-pink-300 transition-all duration-300 transform hover:scale-110">
                    <Heart className="h-6 w-6 text-gray-400 group-hover:text-pink-500 transition-colors duration-300 mx-auto" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Enhanced My Appointments */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-white/50 rounded-3xl blur"></div>
        <div className="relative backdrop-blur-sm bg-white/95 border border-white/60 rounded-3xl shadow-xl">
          <div className="p-8 border-b border-gray-100">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent flex items-center">
              <Calendar className="h-8 w-8 mr-4 text-blue-600" />
              My Appointments
              <div className="ml-4 px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-sm font-medium">
                {appointments.length} Active
              </div>
            </h3>
          </div>
          
          <div className="divide-y divide-gray-100">
            {appointments.map((apt, index) => (
              <div key={apt.id} className="group p-8 hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-purple-50/50 transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <div className="relative">
                      <div className={`w-4 h-4 rounded-full absolute -top-2 -left-2 z-10 ${
                        apt.status === 'confirmed' ? 'bg-green-500 animate-pulse' : 
                        apt.status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}></div>
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                        <User className="h-8 w-8 text-white" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="text-xl font-bold text-gray-900">{apt.doctorName}</h4>
                      <p className="text-gray-600 font-medium flex items-center">
                        <Stethoscope className="h-4 w-4 mr-2" />
                        {apt.specialty}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {apt.date}
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {apt.time}
                        </span>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                          <span className="font-medium">{apt.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                        apt.status === 'confirmed' ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white' :
                        apt.status === 'pending' ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white' :
                        'bg-gradient-to-r from-red-400 to-pink-500 text-white'
                      }`}>
                        {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                      </span>
                    </div>
                    
                    {apt.status === 'confirmed' && (
                      <button className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 blur opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                        <div className="relative flex items-center space-x-2">
                          <Video className="h-5 w-5" />
                          <span>Join Call</span>
                          <PlayCircle className="h-4 w-4 animate-pulse" />
                        </div>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const MedicalRecordsView = () => (
    <div className="space-y-8">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-600 rounded-full opacity-20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 12}s`,
              animationDuration: `${12 + Math.random() * 8}s`
            }}
          />
        ))}
      </div>

      {/* Enhanced Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 via-emerald-500/20 to-teal-500/20 rounded-3xl blur"></div>
        <div className="relative backdrop-blur-md bg-white/90 border border-white/50 p-8 rounded-3xl shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl flex items-center justify-center shadow-xl transform -rotate-3 hover:rotate-3 transition-transform duration-300">
                  <FileText className="h-10 w-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full flex items-center justify-center animate-bounce">
                  <Shield className="h-4 w-4 text-white" />
                </div>
                <div className="absolute -inset-4 bg-gradient-to-r from-green-400/30 to-emerald-600/30 rounded-full blur-xl animate-pulse"></div>
              </div>
              
              <div className="space-y-3">
                <h2 className="text-4xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Digital Health Records
                </h2>
                <p className="text-xl text-gray-600">Secure, comprehensive view of your medical history</p>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                      <CheckCircle className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-600">Blockchain Secured</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-lg flex items-center justify-center">
                      <Shield className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-600">HIPAA Compliant</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-500 rounded-lg flex items-center justify-center">
                      <Globe className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-600">Global Access</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <button className="group relative overflow-hidden flex items-center px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-bold transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 blur opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                <div className="relative flex items-center space-x-2">
                  <Upload className="h-5 w-5" />
                  <span>Upload Record</span>
                </div>
              </button>
              
              <button className="group relative overflow-hidden flex items-center px-6 py-4 border-2 border-gray-200 rounded-2xl hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 transition-all duration-300 bg-white/80 backdrop-blur-sm">
                <Download className="h-5 w-5 mr-2 text-gray-600 group-hover:text-gray-800" />
                <span className="font-medium text-gray-700 group-hover:text-gray-900">Export PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Health Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="group relative overflow-hidden transform transition-all duration-500 hover:scale-105">
          <div className="absolute inset-0 bg-gradient-to-br from-red-400/20 to-pink-600/20 rounded-3xl blur"></div>
          <div className="relative backdrop-blur-sm bg-gradient-to-br from-red-50/80 to-pink-100/80 border border-red-200/50 p-8 rounded-3xl shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <div className="space-y-3">
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Heart className="h-8 w-8 text-white animate-pulse" />
                </div>
                <h3 className="text-xl font-bold text-red-800">Heart Rate</h3>
              </div>
              <div className="text-right">
                <p className="text-4xl font-bold text-red-600 mb-2">72</p>
                <p className="text-lg font-medium text-red-700">BPM</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-red-600 font-medium">Status</span>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Normal Range</span>
              </div>
              <div className="flex items-center justify-between text-sm text-red-600">
                <span>Last 24h Average</span>
                <div className="flex items-center">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  <span>Stable</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="group relative overflow-hidden transform transition-all duration-500 hover:scale-105">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-cyan-600/20 rounded-3xl blur"></div>
          <div className="relative backdrop-blur-sm bg-gradient-to-br from-blue-50/80 to-cyan-100/80 border border-blue-200/50 p-8 rounded-3xl shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <div className="space-y-3">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Activity className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-blue-800">Blood Pressure</h3>
              </div>
              <div className="text-right">
                <p className="text-4xl font-bold text-blue-600 mb-2">120/80</p>
                <p className="text-lg font-medium text-blue-700">mmHg</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-blue-600 font-medium">Status</span>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Optimal</span>
              </div>
              <div className="flex items-center justify-between text-sm text-blue-600">
                <span>Updated Today</span>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  <span>Verified</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="group relative overflow-hidden transform transition-all duration-500 hover:scale-105">
          <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-emerald-600/20 rounded-3xl blur"></div>
          <div className="relative backdrop-blur-sm bg-gradient-to-br from-green-50/80 to-emerald-100/80 border border-green-200/50 p-8 rounded-3xl shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <div className="space-y-3">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Thermometer className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-green-800">Temperature</h3>
              </div>
              <div className="text-right">
                <p className="text-4xl font-bold text-green-600 mb-2">98.6</p>
                <p className="text-lg font-medium text-green-700">°F</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-green-600 font-medium">Status</span>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Normal</span>
              </div>
              <div className="flex items-center justify-between text-sm text-green-600">
                <span>2 Hours Ago</span>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>Recent</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Medical History Timeline */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-white/50 rounded-3xl blur"></div>
        <div className="relative backdrop-blur-sm bg-white/95 border border-white/60 rounded-3xl shadow-xl">
          <div className="p-8 border-b border-gray-100">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent flex items-center">
              <Activity className="h-7 w-7 mr-3 text-indigo-600" />
              Medical History Timeline
              <div className="ml-4 px-3 py-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full text-sm font-medium animate-pulse">
                Live Updates
              </div>
            </h3>
          </div>
          
          <div className="p-8">
            <div className="space-y-8">
              {/* Timeline Entry 1 */}
              <div className="relative flex items-start space-x-6">
                <div className="absolute left-8 top-16 w-0.5 h-24 bg-gradient-to-b from-green-400 to-transparent"></div>
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-xl">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">Annual Health Checkup</h4>
                      <p className="text-gray-600 font-medium">Dr. Sarah Wilson • General Medicine</p>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-bold text-gray-900">September 5, 2025</span>
                      <div className="flex items-center justify-end mt-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                        <span className="text-sm text-gray-600">Excellent Visit</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-50/50 to-white/50 rounded-2xl blur"></div>
                    <div className="relative backdrop-blur-sm bg-gray-50/80 border border-gray-100/50 p-6 rounded-2xl">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-3">
                          <h5 className="font-bold text-gray-900 flex items-center">
                            <Pill className="h-5 w-5 mr-2 text-purple-600" />
                            Prescription
                          </h5>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-white rounded-xl border">
                              <span className="font-medium text-gray-800">Vitamin D3</span>
                              <span className="text-sm text-gray-600 bg-purple-100 px-2 py-1 rounded-full">1000 IU daily</span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-white rounded-xl border">
                              <span className="font-medium text-gray-800">Multivitamin</span>
                              <span className="text-sm text-gray-600 bg-blue-100 px-2 py-1 rounded-full">1 tablet daily</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <h5 className="font-bold text-gray-900 flex items-center">
                            <Target className="h-5 w-5 mr-2 text-green-600" />
                            Recommendations
                          </h5>
                          <div className="space-y-2">
                            <div className="flex items-center p-3 bg-white rounded-xl border">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-3" />
                              <span className="text-gray-800">Regular exercise (30 min daily)</span>
                            </div>
                            <div className="flex items-center p-3 bg-white rounded-xl border">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-3" />
                              <span className="text-gray-800">Balanced diet with more vegetables</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 bg-white rounded-xl border border-green-200/50">
                        <p className="text-gray-700">
                          <strong className="text-green-700">Clinical Notes:</strong> Patient is in excellent health. All vitals within normal range. Continue current lifestyle practices. Next checkup recommended in 12 months.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Timeline Entry 2 */}
              <div className="relative flex items-start space-x-6">
                <div className="absolute left-8 top-16 w-0.5 h-24 bg-gradient-to-b from-blue-400 to-transparent"></div>
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-2xl flex items-center justify-center shadow-xl">
                  <FileText className="h-8 w-8 text-white" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">Comprehensive Blood Panel</h4>
                      <p className="text-gray-600 font-medium">Regional Diagnostic Center</p>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-bold text-gray-900">August 28, 2025</span>
                      <div className="flex items-center justify-end mt-1">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                        <span className="text-sm text-gray-600">Results Available</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-50/50 to-white/50 rounded-2xl blur"></div>
                    <div className="relative backdrop-blur-sm bg-gray-50/80 border border-gray-100/50 p-6 rounded-2xl">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div className="text-center p-4 bg-white rounded-xl border border-green-200/50">
                          <p className="font-bold text-gray-900 mb-1">Hemoglobin</p>
                          <p className="text-2xl font-bold text-green-600 mb-1">13.2</p>
                          <p className="text-xs text-gray-600">g/dL</p>
                          <div className="mt-2 flex justify-center">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          </div>
                        </div>
                        
                        <div className="text-center p-4 bg-white rounded-xl border border-green-200/50">
                          <p className="font-bold text-gray-900 mb-1">Cholesterol</p>
                          <p className="text-2xl font-bold text-green-600 mb-1">180</p>
                          <p className="text-xs text-gray-600">mg/dL</p>
                          <div className="mt-2 flex justify-center">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          </div>
                        </div>
                        
                        <div className="text-center p-4 bg-white rounded-xl border border-green-200/50">
                          <p className="font-bold text-gray-900 mb-1">Blood Sugar</p>
                          <p className="text-2xl font-bold text-green-600 mb-1">95</p>
                          <p className="text-xs text-gray-600">mg/dL</p>
                          <div className="mt-2 flex justify-center">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          </div>
                        </div>
                        
                        <div className="text-center p-4 bg-white rounded-xl border border-yellow-200/50">
                          <p className="font-bold text-gray-900 mb-1">Vitamin D</p>
                          <p className="text-2xl font-bold text-yellow-600 mb-1">28</p>
                          <p className="text-xs text-gray-600">ng/mL</p>
                          <div className="mt-2 flex justify-center">
                            <AlertCircle className="h-4 w-4 text-yellow-500" />
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 bg-white rounded-xl border border-blue-200/50">
                        <p className="text-gray-700">
                          <strong className="text-blue-700">Summary:</strong> All parameters within normal limits. Vitamin D slightly low - supplementation recommended and prescribed.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Current Medications */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-pink-50/50 rounded-3xl blur"></div>
        <div className="relative backdrop-blur-sm bg-white/95 border border-white/60 rounded-3xl shadow-xl">
          <div className="p-8 border-b border-gray-100">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center">
              <Pill className="h-7 w-7 mr-3 text-purple-600" />
              Current Medications
              <div className="ml-4 px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-full text-sm font-medium">
                2 Active
              </div>
            </h3>
          </div>
          
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group relative overflow-hidden transform transition-all duration-300 hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-2xl blur animate-pulse"></div>
                <div className="relative backdrop-blur-sm bg-purple-50/80 border-2 border-purple-200/50 p-6 rounded-2xl shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Pill className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-purple-900">Vitamin D3</h4>
                        <p className="text-purple-700 font-medium">1000 IU daily • With breakfast</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-gradient-to-r from-green-400 to-emerald-500 text-white text-xs font-bold rounded-full animate-pulse">
                      Active
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-purple-600 font-medium">Started:</span>
                      <span className="text-gray-700">Sep 5, 2025</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-purple-600 font-medium">Duration:</span>
                      <span className="text-gray-700">3 months</span>
                    </div>
                    <div className="mt-4 bg-white/60 rounded-xl p-3 border border-purple-200/30">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-purple-700">Progress</span>
                        <span className="text-xs text-gray-600">60% Complete</span>
                      </div>
                      <div className="w-full bg-purple-200 rounded-full h-2">
                        <div className="bg-gradient-to-r from-purple-500 to-indigo-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="group relative overflow-hidden transform transition-all duration-300 hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-cyan-400/10 rounded-2xl blur"></div>
                <div className="relative backdrop-blur-sm bg-blue-50/80 border-2 border-blue-200/50 p-6 rounded-2xl shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Sparkles className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-blue-900">Multivitamin Complex</h4>
                        <p className="text-blue-700 font-medium">1 tablet daily • After dinner</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-gradient-to-r from-green-400 to-emerald-500 text-white text-xs font-bold rounded-full animate-pulse">
                      Active
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-blue-600 font-medium">Started:</span>
                      <span className="text-gray-700">Sep 5, 2025</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-blue-600 font-medium">Duration:</span>
                      <span className="text-gray-700">Ongoing</span>
                    </div>
                    <div className="mt-4 bg-white/60 rounded-xl p-3 border border-blue-200/30">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-blue-700">Daily Intake</span>
                        <span className="text-xs text-green-600 flex items-center">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          On Track
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-blue-600" />
                        <span className="text-sm text-gray-700">Next dose: After dinner today</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Medication Reminders */}
            <div className="mt-8 p-6 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200/50 rounded-2xl">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
                  <Bell className="h-5 w-5 text-white animate-bounce" />
                </div>
                <h4 className="text-lg font-bold text-gray-900">Medication Reminders</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-yellow-200/30">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                    <span className="font-medium text-gray-800">Vitamin D3 due now</span>
                  </div>
                  <button className="px-4 py-2 bg-gradient-to-r from-orange-400 to-red-500 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-200">
                    Mark Taken
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-blue-200/30">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="font-medium text-gray-800">Multivitamin - 6 hours</span>
                  </div>
                  <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">Scheduled</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 relative overflow-hidden">
      {/* Dynamic Background Pattern */}
      <div className="fixed inset-0 opacity-30 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.1) 0%, transparent 50%), 
                          radial-gradient(circle at 75% 75%, rgba(147, 51, 234, 0.1) 0%, transparent 50%),
                          radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.05) 0%, transparent 50%)`
        }}></div>
      </div>

      {/* Enhanced Header */}
      <header className="relative backdrop-blur-md bg-white/90 shadow-lg border-b border-white/40 sticky top-0 z-50">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-cyan-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 text-white p-3 rounded-2xl shadow-xl transform rotate-3 hover:rotate-6 transition-transform duration-300">
                  <Heart className="h-8 w-8 animate-pulse" />
                </div>
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-400/50 to-purple-400/50 rounded-2xl blur animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-800 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Rural Healthcare Platform
                </h1>
                <p className="text-gray-600 font-medium">AI-Powered Medical Care for Everyone</p>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              {/* Enhanced User Type Switcher */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-2xl blur"></div>
                <div className="relative flex bg-white/80 backdrop-blur-sm rounded-2xl p-1.5 border border-white/40 shadow-lg">
                  <button
                    onClick={() => setUserType('patient')}
                    className={`px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                      userType === 'patient' 
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105' 
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    Patient Portal
                  </button>
                  <button
                    onClick={() => setUserType('doctor')}
                    className={`px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                      userType === 'doctor' 
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105' 
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    Doctor Dashboard
                  </button>
                </div>
              </div>

              {/* Enhanced Notification Button */}
              <button className="relative p-4 text-gray-600 hover:text-gray-900 transition-all duration-300 bg-white/80 backdrop-blur-sm rounded-2xl border border-white/40 shadow-lg hover:shadow-xl transform hover:scale-110">
                <Bell className="h-6 w-6" />
                <span className="absolute top-2 right-2 h-3 w-3 bg-gradient-to-r from-red-500 to-pink-600 rounded-full animate-ping"></span>
                <span className="absolute top-2 right-2 h-3 w-3 bg-red-500 rounded-full"></span>
              </button>

              {/* Enhanced User Profile */}
              <div className="flex items-center space-x-4 bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-white/40 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <User className="h-6 w-6 text-white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                </div>
                <div className="hidden md:block">
                  <p className="font-bold text-gray-900">
                    {userType === 'patient' ? 'John Doe' : 'Dr. Sarah Wilson'}
                  </p>
                  <p className="text-sm text-gray-600">
                    {userType === 'patient' ? 'Patient ID: RH001234' : 'Medical License: MD-2023'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Enhanced Navigation */}
      <nav className="relative backdrop-blur-sm bg-white/70 border-b border-white/30 sticky top-20 z-40">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-cyan-500/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-2 overflow-x-auto py-4">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: Activity, gradient: 'from-blue-500 to-cyan-600' },
              { id: 'symptoms', label: 'AI Symptom Checker', icon: Brain, gradient: 'from-purple-500 to-pink-600' },
              { id: 'appointments', label: 'Video Consultations', icon: Video, gradient: 'from-green-500 to-emerald-600' },
              { id: 'records', label: 'Health Records', icon: FileText, gradient: 'from-indigo-500 to-purple-600' }
            ].map(item => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`group relative flex items-center px-6 py-4 rounded-2xl font-bold text-sm transition-all duration-300 whitespace-nowrap transform hover:scale-105 ${
                    isActive
                      ? 'bg-white/90 shadow-xl border-2 border-white/50 scale-105'
                      : 'hover:bg-white/50 border-2 border-transparent'
                  }`}
                >
                  {isActive && (
                    <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-10 rounded-2xl`}></div>
                  )}
                  <div className="relative flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isActive 
                        ? `bg-gradient-to-r ${item.gradient} shadow-lg` 
                        : 'bg-gray-100 group-hover:bg-gray-200'
                    }`}>
                      <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-gray-600'} ${isActive ? 'animate-pulse' : ''}`} />
                    </div>
                    <span className={isActive ? 'bg-gradient-to-r bg-clip-text text-transparent ' + item.gradient : 'text-gray-600 group-hover:text-gray-800'}>
                      {item.label}
                    </span>
                  </div>
                  {isActive && (
                    <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r ${item.gradient} rounded-full`}></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {currentView === 'dashboard' && <DashboardView />}
        {currentView === 'symptoms' && <SymptomCheckerView />}
        {currentView === 'appointments' && <AppointmentsView />}
        {currentView === 'records' && <MedicalRecordsView />}
      </main>

      {/* Enhanced Emergency FAB */}
      <div className="fixed bottom-8 right-8 z-50">
        <div className="relative">
          <button className="group bg-gradient-to-r from-red-600 to-pink-600 text-white p-6 rounded-full shadow-2xl hover:shadow-red-500/25 transition-all duration-300 transform hover:scale-110 animate-pulse">
            <Phone className="h-8 w-8" />
            <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-pink-400 rounded-full blur opacity-50 group-hover:opacity-75 transition-opacity duration-300 animate-pulse"></div>
          </button>
          <div className="absolute bottom-20 right-0 transform translate-x-2">
            <div className="bg-red-600 text-white px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap shadow-xl backdrop-blur-sm border border-red-400/30">
              Emergency: 108
              <div className="absolute bottom-0 right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-red-600"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Footer */}
      <footer className="relative bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20 text-white mt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 to-gray-800/95 backdrop-blur-sm"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-2xl shadow-xl">
                  <Heart className="h-8 w-8 text-white animate-pulse" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Rural Healthcare Platform
                  </h3>
                  <p className="text-gray-400 font-medium">Smart India Hackathon 2025</p>
                </div>
              </div>
              
              <p className="text-gray-300 text-lg leading-relaxed max-w-lg">
                Bridging the healthcare gap in rural areas through AI-powered telemedicine, 
                connecting patients with qualified doctors anytime, anywhere.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center space-x-3 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                  <Users className="h-6 w-6 text-blue-400" />
                  <div>
                    <p className="font-bold text-white">50,000+</p>
                    <p className="text-gray-400 text-sm">Patients Served</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                  <Shield className="h-6 w-6 text-green-400" />
                  <div>
                    <p className="font-bold text-white">HIPAA</p>
                    <p className="text-gray-400 text-sm">Compliant</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-white">Quick Access</h4>
              <ul className="space-y-4">
                {['Emergency Services', 'Find Specialists', 'Health Tips', 'Medicine Reminders', 'Lab Reports'].map((item, index) => (
                  <li key={index}>
                    <button className="group flex items-center space-x-3 text-gray-300 hover:text-white transition-colors duration-300">
                      <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" />
                      <span>{item}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-white">Emergency Contacts</h4>
              <div className="space-y-4">
                {[
                  { icon: Phone, label: 'Ambulance: 108', color: 'text-red-400' },
                  { icon: Phone, label: 'Health Helpline: 104', color: 'text-blue-400' },
                  { icon: MapPin, label: 'Nearest Hospital', color: 'text-green-400' },
                  { icon: Stethoscope, label: '24/7 Support', color: 'text-purple-400' }
                ].map((contact, index) => {
                  const Icon = contact.icon;
                  return (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 hover:bg-white/10 transition-colors duration-300">
                      <Icon className={`h-5 w-5 ${contact.color}`} />
                      <span className="text-gray-300">{contact.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700/50 mt-12 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <p className="text-gray-400">
                © 2025 Rural Healthcare Platform. Developed for Smart India Hackathon.
              </p>
              <div className="flex items-center space-x-6">
                {[
                  { icon: CheckCircle, label: 'SSL Secured', color: 'text-green-500' },
                  { icon: Shield, label: 'Data Protected', color: 'text-blue-500' },
                  { icon: Heart, label: 'Made with Care', color: 'text-red-500' }
                ].map((badge, index) => {
                  const Icon = badge.icon;
                  return (
                    <span key={index} className="flex items-center text-sm">
                      <Icon className={`h-4 w-4 ${badge.color} mr-2`} />
                      <span className="text-gray-400">{badge.label}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(-5px) rotate(-1deg); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default RuralHealthcarePlatform;