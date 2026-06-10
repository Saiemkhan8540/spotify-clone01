import React from 'react'
import axios from "axios"

const CreatePost = () => {

    const handleSubmit = async (e) => {
        e.preventDefault()
    }
  return (
    <section className="create-post-section">
      <h1>Create Post</h1>

      <form>
        <input
          type="file"
          name="image"
          accept="image/*"
        />

        <input
          type="text"
          name="caption"
          placeholder="Enter caption"
          required
        />

        <button type="submit">
          Submit
        </button>
      </form>
    </section>
  );
};

export default CreatePost;