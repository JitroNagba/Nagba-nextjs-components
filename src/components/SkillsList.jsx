import React from 'react';
import styles from './SkillList.module.css'; 

const MY_SKILLS = [
  { name: 'Volleyball', color: 'blue' },
  { name: 'Programming', color: 'green' },
  { name: 'Gaming', color: 'red' },
];

function SkillList() {
  return (
    <div className={styles.skillContainer}>
      <h3 className={styles.skillTitle}>Skills</h3>
      
      <div className={styles.skillsGrid}>
        {MY_SKILLS.map((skill, index) => (
          <div key={index} className={styles.skillCard}>
            <span className={styles.skillName}>{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SkillList;