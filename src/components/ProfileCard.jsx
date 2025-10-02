import React from 'react';
import styles from './ProfileCard.module.css'; 
const PROFILE_DATA = {
  name: "Jitro P. Nagba",
  role: "Student",
  age: 19,
  description: "A college student who want to gain more knowledge about programming, because sometimes i wanna be an developer",
  imageUrl: "https://picsum.photos/id/1011/200/200" 
};

function ProfileCard() {
  const { name, role, age, description, imageUrl } = PROFILE_DATA;

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img 
          src={imageUrl} 
          alt={`Profile of ${name}`} 
          className={styles.profileImage}
        />
      </div>
      <h2 className={styles.name}>{name}</h2>
      <p className={styles.roleAge}>{role} • Age: {age}</p>
      
      <div className={styles.descriptionBox}>
        <p className={styles.descriptionText}>{description}</p>
      </div>
    </div>
  );
}

export default ProfileCard;