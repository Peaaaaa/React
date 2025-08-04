import ProfilePicture from "../components/ProfilePicture";
import AboutMe from "../components/AboutMe";
import Skills from "../components/Skills";
import Button from "../components/Button";

function Profile() {
  return (
    <div className="cpm-profile">
      <ProfilePicture />
      <AboutMe />
      <Skills />  
      <Button />
    </div>
  );
}

export default Profile;

