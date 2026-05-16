import './InstaPost.css';
import { useState } from "react";
import img from '../../Images/Books.png';

function InstaPost() {

    const [likes, setLikes] = useState(0);

    return (
        <div>
            <div>
                <div className="post-image-container">
                    <img className='insta-post' src={img} alt='book' />
                </div>
            </div>
            <div className="post-actions">

                <button onClick={() => setLikes(likes + 1)}>
                    ❤️ Like {likes}
                </button>

                <button>
                    💬
                </button>

                <button>
                    📤
                </button>

            </div>
        </div>
    );
}

export default InstaPost;