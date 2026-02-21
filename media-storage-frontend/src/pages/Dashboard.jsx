import Navbar from "../components/Navbar";
import UploadMedia from "../components/UploadMedia";
import MediaList from "../components/MediaList";

function Dashboard() {

  return (
    <div>

      <div>
        <Navbar />
        <UploadMedia />
      <br />

      <br />
      
        <MediaList />

      </div>

    </div>
  );
}

export default Dashboard;
