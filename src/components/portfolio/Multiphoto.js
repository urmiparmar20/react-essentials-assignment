
import {useState} from 'react';


function Multiphoto() {

    const photos = [
        "https://i.pravatar.cc/150?img=1",
        "https://i.pravatar.cc/150?img=2",
        "https://i.pravatar.cc/150?img=3"
    ];
    const [photoIndex, setPhotoIndex] = useState(0);
    return (
        <div  className="multi-photo">
            <button onClick={() => alert("Welcome to my profile!")}>
                Say Hi
            </button><img src={photos[photoIndex]} alt="profile" />
            <button
                onClick={() =>
                    setPhotoIndex((photoIndex + 1) % photos.length)
                }
            >
                Change Photo
            </button></div>
    );
}

export default Multiphoto;