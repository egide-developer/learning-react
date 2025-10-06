import React from 'react'
import image from  './../assets/react.svg';
import './ProfilePage.css'

const ProfilePage = () => {
  return (
    <div className="profile-container">
      <div className="img">
        <img src={image} width={100} alt="" />
      </div>
    </div>
  )
}

export default ProfilePage