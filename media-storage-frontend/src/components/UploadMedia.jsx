import { useState } from "react";
import API from "../services/api";

function UploadMedia() {

  const [file, setFile] = useState(null);

  const upload = async () => {

    const formData = new FormData();

    formData.append("file", file);

    await API.post("/media/upload", formData);

    alert("Uploaded");

  };

  return (
    <div>
     <br />
    <div>
      <input
        style={{marginLeft: "10px"}}
        type="file"
        placeholder="uploadfile"
        onChange={(e) => setFile(e.target.files[0])}
        />

      <button style={{marginLeft: "10px"}}
        onClick={upload}
        >
        Upload
      </button>

    </div>
    </div>
  );
}

export default UploadMedia;
