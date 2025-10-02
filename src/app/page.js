"use client";
import Header from '@/components/Header';
import ProfileCard from '@/components/ProfileCard';
import SkillsList from '@/components/SkillsList';

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', paddingBottom: '50px' }}>
      
      
      <main>
        <Header />
        <ProfileCard />
        <SkillsList />
      </main>

      <footer style={{ 
        textAlign: 'center', 
        padding: '20px', 
        fontSize: '0.8em', 
        color: 'var(--text-muted)' 
      }}>
        © 2025 Jitro P. Nagba. All rights reserved.
      </footer>
    </div>
  );
}