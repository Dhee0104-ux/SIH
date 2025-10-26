// Client-side data management for static export
// This file provides a simple localStorage-based solution for demo purposes

export interface UserData {
  id: string;
  email: string;
  name?: string;
  age?: number;
  gender?: string;
  class?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AptitudeTestData {
  id: string;
  userId: string;
  score: number;
  interests: string[];
  strengths: string[];
  personality: string[];
  completedAt: string;
}

export interface CourseData {
  id: string;
  name: string;
  stream: string;
  duration: number;
  description?: string;
  careerPaths: string[];
  skills: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CollegeData {
  id: string;
  name: string;
  location: string;
  district: string;
  state: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  facilities: string[];
  medium?: string;
  established?: number;
  latitude?: number;
  longitude?: number;
  createdAt: string;
  updatedAt: string;
}

export interface TimelineEventData {
  id: string;
  userId: string;
  title: string;
  description: string;
  date: string;
  category: string;
  isNotified: boolean;
  createdAt: string;
}

class ClientDataManager {
  private readonly STORAGE_KEYS = {
    USER: 'eduguide_user',
    APTITUDE_TEST: 'eduguide_aptitude_test',
    TIMELINE_EVENTS: 'eduguide_timeline_events',
    SAVED_COLLEGES: 'eduguide_saved_colleges',
  };

  // User management
  getUser(): UserData | null {
    const data = localStorage.getItem(this.STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  }

  saveUser(user: UserData): void {
    localStorage.setItem(this.STORAGE_KEYS.USER, JSON.stringify(user));
  }

  updateUser(updates: Partial<UserData>): UserData | null {
    const user = this.getUser();
    if (!user) return null;
    
    const updatedUser = { ...user, ...updates, updatedAt: new Date().toISOString() };
    this.saveUser(updatedUser);
    return updatedUser;
  }

  // Aptitude test management
  getAptitudeTest(): AptitudeTestData | null {
    const data = localStorage.getItem(this.STORAGE_KEYS.APTITUDE_TEST);
    return data ? JSON.parse(data) : null;
  }

  saveAptitudeTest(test: AptitudeTestData): void {
    localStorage.setItem(this.STORAGE_KEYS.APTITUDE_TEST, JSON.stringify(test));
  }

  // Timeline events management
  getTimelineEvents(): TimelineEventData[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.TIMELINE_EVENTS);
    return data ? JSON.parse(data) : [];
  }

  saveTimelineEvent(event: TimelineEventData): void {
    const events = this.getTimelineEvents();
    events.push(event);
    localStorage.setItem(this.STORAGE_KEYS.TIMELINE_EVENTS, JSON.stringify(events));
  }

  updateTimelineEvent(id: string, updates: Partial<TimelineEventData>): void {
    const events = this.getTimelineEvents();
    const index = events.findIndex(e => e.id === id);
    if (index !== -1) {
      events[index] = { ...events[index], ...updates };
      localStorage.setItem(this.STORAGE_KEYS.TIMELINE_EVENTS, JSON.stringify(events));
    }
  }

  deleteTimelineEvent(id: string): void {
    const events = this.getTimelineEvents();
    const filteredEvents = events.filter(e => e.id !== id);
    localStorage.setItem(this.STORAGE_KEYS.TIMELINE_EVENTS, JSON.stringify(filteredEvents));
  }

  // Saved colleges management
  getSavedColleges(): string[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.SAVED_COLLEGES);
    return data ? JSON.parse(data) : [];
  }

  saveCollege(collegeId: string): void {
    const savedColleges = this.getSavedColleges();
    if (!savedColleges.includes(collegeId)) {
      savedColleges.push(collegeId);
      localStorage.setItem(this.STORAGE_KEYS.SAVED_COLLEGES, JSON.stringify(savedColleges));
    }
  }

  unsaveCollege(collegeId: string): void {
    const savedColleges = this.getSavedColleges();
    const filteredColleges = savedColleges.filter(id => id !== collegeId);
    localStorage.setItem(this.STORAGE_KEYS.SAVED_COLLEGES, JSON.stringify(filteredColleges));
  }

  isCollegeSaved(collegeId: string): boolean {
    const savedColleges = this.getSavedColleges();
    return savedColleges.includes(collegeId);
  }

  // Clear all data
  clearAllData(): void {
    Object.values(this.STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  }

  // Check if localStorage is available
  isLocalStorageAvailable(): boolean {
    try {
      const testKey = '__test__';
      localStorage.setItem(testKey, testKey);
      localStorage.removeItem(testKey);
      return true;
    } catch (e) {
      return false;
    }
  }
}

export const clientData = new ClientDataManager();

// Static data for courses and colleges (since we can't use database in static export)
export const staticCourses: CourseData[] = [
  {
    id: '1',
    name: 'Bachelor of Engineering',
    stream: 'Science',
    duration: 4,
    description: 'Comprehensive engineering program with various specializations',
    careerPaths: ['Software Engineer', 'Mechanical Engineer', 'Civil Engineer', 'Electrical Engineer'],
    skills: ['Mathematics', 'Physics', 'Problem Solving', 'Technical Skills'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Bachelor of Science',
    stream: 'Science',
    duration: 3,
    description: 'Fundamental science education with research opportunities',
    careerPaths: ['Research Scientist', 'Data Analyst', 'Laboratory Technician', 'Science Teacher'],
    skills: ['Scientific Method', 'Research', 'Analysis', 'Critical Thinking'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    name: 'Bachelor of Commerce',
    stream: 'Commerce',
    duration: 3,
    description: 'Business and commerce education with practical applications',
    careerPaths: ['Accountant', 'Financial Analyst', 'Business Manager', 'Marketing Executive'],
    skills: ['Accounting', 'Finance', 'Business Management', 'Communication'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '4',
    name: 'Bachelor of Arts',
    stream: 'Arts',
    duration: 3,
    description: 'Liberal arts education with diverse subject options',
    careerPaths: ['Journalist', 'Teacher', 'Social Worker', 'Public Relations Officer'],
    skills: ['Communication', 'Critical Thinking', 'Research', 'Creative Writing'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];

export const staticColleges: CollegeData[] = [
  {
    id: '1',
    name: 'Government Engineering College',
    location: 'Mumbai',
    district: 'Mumbai',
    state: 'Maharashtra',
    address: '123 Engineering Road, Mumbai',
    phone: '+91-22-12345678',
    email: 'info@gecmumbai.edu.in',
    website: 'www.gecmumbai.edu.in',
    facilities: ['Library', 'Laboratory', 'Hostel', 'Internet', 'Sports'],
    medium: 'English',
    established: 1960,
    latitude: 19.0760,
    longitude: 72.8777,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Government Science College',
    location: 'Delhi',
    district: 'New Delhi',
    state: 'Delhi',
    address: '456 Science Avenue, Delhi',
    phone: '+91-11-23456789',
    email: 'admin@gscdelhi.edu.in',
    website: 'www.gscdelhi.edu.in',
    facilities: ['Library', 'Laboratory', 'Computer Center', 'Hostel'],
    medium: 'English',
    established: 1952,
    latitude: 28.6139,
    longitude: 77.2090,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    name: 'Government Commerce College',
    location: 'Bangalore',
    district: 'Bangalore',
    state: 'Karnataka',
    address: '789 Commerce Street, Bangalore',
    phone: '+91-80-34567890',
    email: 'info@gccbangalore.edu.in',
    website: 'www.gccbangalore.edu.in',
    facilities: ['Library', 'Computer Lab', 'Seminar Hall', 'Cafeteria'],
    medium: 'English',
    established: 1975,
    latitude: 12.9716,
    longitude: 77.5946,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '4',
    name: 'Government Arts College',
    location: 'Chennai',
    district: 'Chennai',
    state: 'Tamil Nadu',
    address: '321 Arts Road, Chennai',
    phone: '+91-44-45678901',
    email: 'principal@gacchennai.edu.in',
    website: 'www.gacchennai.edu.in',
    facilities: ['Library', 'Auditorium', 'Art Studio', 'Hostel'],
    medium: 'English, Tamil',
    established: 1854,
    latitude: 13.0827,
    longitude: 80.2707,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];