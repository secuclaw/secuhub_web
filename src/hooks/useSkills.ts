'use client';

import { useState, useEffect, useCallback } from 'react';
import { Skill, MarketCategory, SortOption } from '@/lib/types';
import { mockSkills } from '@/lib/mock-data';

interface UseSkillsOptions {
  initialCategory?: MarketCategory | null;
  initialSearch?: string;
  initialSort?: SortOption;
  initialTag?: string | null;
}

export function useSkills(options: UseSkillsOptions = {}) {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<MarketCategory | null>(options.initialCategory || null);
  const [search, setSearch] = useState(options.initialSearch || '');
  const [sort, setSort] = useState<SortOption>(options.initialSort || 'downloads');
  const [tag, setTag] = useState<string | null>(options.initialTag || null);

  const fetchSkills = useCallback(async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Load from localStorage first, fallback to mockSkills
    let result: Skill[] = [];
    const stored = localStorage.getItem('admin_skills');
    if (stored) {
      try {
        result = JSON.parse(stored);
      } catch {
        result = [...mockSkills];
      }
    } else {
      result = [...mockSkills];
    }

    // Filter only active (published) skills for marketplace
    result = result.filter((skill: any) => (skill as any).status !== 'inactive');

    if (category) {
      result = result.filter(skill => skill.category === category);
    }

    if (tag) {
      result = result.filter(skill => skill.tags.includes(tag));
    }

    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(skill =>
        skill.name.toLowerCase().includes(searchLower) ||
        skill.description.toLowerCase().includes(searchLower) ||
        skill.tags.some(t => t.toLowerCase().includes(searchLower))
      );
    }

    switch (sort) {
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'downloads':
        result.sort((a, b) => b.downloads - a.downloads);
        break;
      case 'newest':
        result.sort((a, b) => {
          const dateA = a.updatedAt || a.createdAt || '';
          const dateB = b.updatedAt || b.createdAt || '';
          return dateB.localeCompare(dateA);
        });
        break;
    }

    setSkills(result);
    setLoading(false);
  }, [category, search, sort, tag]);

  useEffect(() => {
    fetchSkills();
  }, [fetchSkills]);

  const clearFilters = useCallback(() => {
    setCategory(null);
    setSearch('');
    setSort('downloads');
    setTag(null);
  }, []);

  return {
    skills,
    loading,
    category,
    setCategory,
    search,
    setSearch,
    sort,
    setSort,
    tag,
    setTag,
    clearFilters,
    refresh: fetchSkills,
  };
}

export function useSkill(id: string) {
  const [skill, setSkill] = useState<Skill | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSkill = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    await new Promise(resolve => setTimeout(resolve, 200));
    
    // Load from localStorage first
    let skills: Skill[] = [];
    const stored = localStorage.getItem('admin_skills');
    if (stored) {
      try {
        skills = JSON.parse(stored);
      } catch {
        skills = [...mockSkills];
      }
    } else {
      skills = [...mockSkills];
    }
    
    const foundSkill = skills.find(s => s.id === id);
    
    if (foundSkill) {
      setSkill(foundSkill);
    } else {
      setError('Skill not found');
    }
    
    setLoading(false);
  }, [id]);

  useEffect(() => {
    fetchSkill();
  }, [fetchSkill]);

  return { skill, loading, error, refresh: fetchSkill };
}
