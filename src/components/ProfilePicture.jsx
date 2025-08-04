import ProfilePic from "../assets/ProfilePic.jpg"; 

function ProfilePicture() {
  return (
    <div className="profile-picture">
      <img src={ProfilePic} alt="Profile" />
    </div>
  );
}

export default ProfilePicture;