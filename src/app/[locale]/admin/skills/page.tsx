'use client';

import React, { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Header, Footer } from '@/components/layout';
import { Button, Badge, SearchInput } from '@/components/ui';
import { Skill, MarketCategory } from '@/lib/types';
import { mockSkills } from '@/lib/mock-data';

type Locale = 'zh' | 'en';

export default function AdminSkillsPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const t = useTranslations('admin.skills');
  const tCommon = useTranslations('common');
  const tCategory = useTranslations('skills.category');
  
  const [locale, setLocale] = useState<Locale>('zh');
  const [skills, setSkills] = useState<Skill[]>([]);
  const [filteredSkills, setFilteredSkills] = useState<Skill[]>([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [formData, setFormData] = useState<Partial<Skill> & { status?: string }>({
    name: '',
    version: '1.0.0',
    description: '',
    author: '',
    category: 'threat-intel',
    tags: [],
    rating: 0,
    downloads: 0,
    installed: false,
    status: 'active',
  });

  // Load skills from localStorage or fallback to mockSkills
  useEffect(() => {
    params.then((p) => {
      setLocale(p.locale as Locale);
      const stored = localStorage.getItem('admin_skills');
      if (stored) {
        try {
          setSkills(JSON.parse(stored));
        } catch {
          setSkills([...mockSkills]);
        }
      } else {
        setSkills([...mockSkills]);
      }
    });
  }, [params]);

  // Save skills to localStorage whenever they change
  useEffect(() => {
    if (skills.length > 0) {
      localStorage.setItem('admin_skills', JSON.stringify(skills));
    }
  }, [skills]);

  useEffect(() => {
    let result = [...skills];
    if (search) {
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.description.toLowerCase().includes(search.toLowerCase()) ||
          s.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()))
      );
    }
    setFilteredSkills(result);
  }, [search, skills]);

  const handleCreate = () => {
    setEditingSkill(null);
    setFormData({
      name: '',
      version: '1.0.0',
      description: '',
      author: '',
      category: 'threat-intel',
      tags: [],
      rating: 0,
      downloads: 0,
      installed: false,
      status: 'active',
    });
    setIsModalOpen(true);
  };

  const handleEdit = (skill: Skill) => {
    setEditingSkill(skill);
    setFormData({ ...skill });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm(t('confirmDelete'))) {
      setSkills(skills.filter((s) => s.id !== id));
    }
  };

  const handleSave = () => {
    if (!formData.name || !formData.description) {
      alert(t('fillRequired'));
      return;
    }

    if (editingSkill) {
      setSkills(
        skills.map((s) =>
          s.id === editingSkill.id ? { ...s, ...formData } as Skill : s
        )
      );
    } else {
      const newSkill: Skill = {
        id: formData.name?.toLowerCase().replace(/\s+/g, '-') || 'new-skill',
        name: formData.name || '',
        version: formData.version || '1.0.0',
        description: formData.description || '',
        author: formData.author || '',
        category: formData.category as MarketCategory || 'threat-intel',
        tags: formData.tags || [],
        rating: formData.rating || 0,
        downloads: formData.downloads || 0,
        installed: false,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
      };
      setSkills([...skills, newSkill]);
    }
    setIsModalOpen(false);
  };

  // Get effective status (default to 'active' if not set)
  const getSkillStatus = (skill: any) => skill?.status || 'active';

  const toggleStatus = (skill: Skill) => {
    setSkills(
      skills.map((s) =>
        s.id === skill.id
          ? { ...s, status: getSkillStatus(s) === 'active' ? 'inactive' : 'active' }
          : s
      )
    );
  };

  const getCategoryName = (category: string) => {
    return tCategory(category as MarketCategory) || category;
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <Header />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
            {t('title')}
          </h1>
          <Button onClick={handleCreate}>
            {t('addNew')}
          </Button>
        </div>

        <div className="mb-6">
          <SearchInput
            value={search}
            onChange={(value: string) => setSearch(value)}
            placeholder={t('search')}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full" style={{ color: 'var(--text-primary)' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-default)' }}>
                <th className="text-left py-3 px-4">{t('name')}</th>
                <th className="text-left py-3 px-4">{t('category')}</th>
                <th className="text-left py-3 px-4">{t('author')}</th>
                <th className="text-left py-3 px-4">{t('version')}</th>
                <th className="text-left py-3 px-4">{t('status')}</th>
                <th className="text-left py-3 px-4">{t('actions')}</th>
              </tr>
            </thead>
            <tbody>
              {filteredSkills.map((skill) => (
                <tr key={skill.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td className="py-3 px-4">
                    <div className="font-medium">{skill.name}</div>
                    <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {skill.description.substring(0, 50)}...
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant="default">
                      {getCategoryName(skill.category)}
                    </Badge>
                  </td>
                  <td className="py-3 px-4">{skill.author}</td>
                  <td className="py-3 px-4">{skill.version}</td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => toggleStatus(skill)}
                      className={`px-2 py-1 rounded text-xs ${
                        getSkillStatus(skill) === 'active'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {getSkillStatus(skill) === 'active' ? t('active') : t('inactive')}
                    </button>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(skill)}>
                        {t('edit')}
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => handleDelete(skill.id)}>
                        {t('delete')}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-12" style={{ color: 'var(--text-secondary)' }}>
            {t('noSkills')}
          </div>
        )}
      </main>

      <Footer />

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div 
            className="rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-default)' }}
          >
            <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              {editingSkill ? t('editSkill') : t('addSkill')}
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-primary)' }}>
                  {t('name')} *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded border"
                  style={{ 
                    background: 'var(--bg-primary)', 
                    borderColor: 'var(--border-default)',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-primary)' }}>
                    {t('version')}
                  </label>
                  <input
                    type="text"
                    value={formData.version}
                    onChange={(e) => setFormData({ ...formData, version: e.target.value })}
                    className="w-full px-3 py-2 rounded border"
                    style={{ 
                      background: 'var(--bg-primary)', 
                      borderColor: 'var(--border-default)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-primary)' }}>
                    {t('author')}
                  </label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="w-full px-3 py-2 rounded border"
                    style={{ 
                      background: 'var(--bg-primary)', 
                      borderColor: 'var(--border-default)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-primary)' }}>
                  {t('category')}
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as MarketCategory })}
                  className="w-full px-3 py-2 rounded border"
                  style={{ 
                    background: 'var(--bg-primary)', 
                    borderColor: 'var(--border-default)',
                    color: 'var(--text-primary)'
                  }}
                >
                  <option value="threat-intel">{tCategory('threat-intel')}</option>
                  <option value="vuln-scanner">{tCategory('vuln-scanner')}</option>
                  <option value="compliance">{tCategory('compliance')}</option>
                  <option value="phishing-sim">{tCategory('phishing-sim')}</option>
                  <option value="incident-response">{tCategory('incident-response')}</option>
                  <option value="forensic">{tCategory('forensic')}</option>
                  <option value="supply-chain">{tCategory('supply-chain')}</option>
                  <option value="pentest">{tCategory('pentest')}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-primary)' }}>
                  {t('description')} *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 rounded border"
                  style={{ 
                    background: 'var(--bg-primary)', 
                    borderColor: 'var(--border-default)',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-primary)' }}>
                  {t('tags')} (comma separated)
                </label>
                <input
                  type="text"
                  value={formData.tags?.join(', ')}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value.split(',').map(t => t.trim()) })}
                  className="w-full px-3 py-2 rounded border"
                  style={{ 
                    background: 'var(--bg-primary)', 
                    borderColor: 'var(--border-default)',
                    color: 'var(--text-primary)'
                  }}
                  placeholder="APT, IOC, Threat Feeds"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-primary)' }}>
                    {t('rating')}
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    max="5"
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 rounded border"
                    style={{ 
                      background: 'var(--bg-primary)', 
                      borderColor: 'var(--border-default)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-primary)' }}>
                    {t('downloads')}
                  </label>
                  <input
                    type="number"
                    value={formData.downloads}
                    onChange={(e) => setFormData({ ...formData, downloads: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 rounded border"
                    style={{ 
                      background: 'var(--bg-primary)', 
                      borderColor: 'var(--border-default)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                {t('cancel')}
              </Button>
              <Button onClick={handleSave}>
                {t('save')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
