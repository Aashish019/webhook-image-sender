import React, { useState, useRef } from 'react';
import axios from 'axios';

function ImageUploader() {
    const [image, setImage] = useState(null);
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const formRef = useRef(null);
    const webhookUrl = 'https://n8n.mcmillan.solutions/webhook-test/07f9a28b-cc97-429e-8f4c-9cdb71113b1b';

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setImage(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setImage(e.target.files[0]);
        }
    };

    const clearForm = () => {
        setImage(null);
        setDescription('');
        if (formRef.current) {
            formRef.current.reset();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        const formData = new FormData();
        formData.append('image', image);
        formData.append('description', description);

        try {
            await axios.post(webhookUrl, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            alert('Successfully posted!');
            clearForm();
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to post');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="header">
                <h1>MCM LinkedIn Post Uploader</h1>
                <p>Upload images and descriptions for your LinkedIn posts</p>
            </div>
            <div className="container">
                <form onSubmit={handleSubmit} ref={formRef}>
                    <div 
                        className={`input-group upload-area ${dragActive ? 'drag-active' : ''}`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                    >
                        <label htmlFor="image" className="upload-label">
                            {image ? image.name : 'Drag and drop your image here or click to upload'}
                        </label>
                        <input 
                            id="image"
                            type="file" 
                            accept="image/*"
                            onChange={handleFileChange}
                            className="file-input"
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Enter your description here..."
                            required
                        />
                    </div>
                    <button type="submit" disabled={loading}>
                        {loading ? 'Posting...' : 'Post'}
                    </button>
                </form>
            </div>
        </>
    );
}

export default ImageUploader;