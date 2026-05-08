'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import classes from './image-picker.module.css'
export default function ImagePicker({ name, label }) {
    const [pickedImage, setPickedImage] = useState();
    const imageInput = useRef();
    function handlePickClick() {
        imageInput.current.click();

    }
    function handleImageChange(event) {
        const pickedFile = event.target.files[0];
        if (!pickedFile) {
            setPickedImage(null);
            return;
        }

        const fileReader = new FileReader();
        fileReader.onload = () => {
            setPickedImage(fileReader.result);
        }
        fileReader.readAsDataURL(pickedFile);


    }
    return <div className={classes.picker}>
        <label htmlFor={name}>
            {label}
        </label>
        <div className={classes.controls}>
            <div className={classes.preview}>
                {!pickedImage && <p>No image picked yet.</p>}
                {pickedImage && (
                    <Image src={pickedImage}
                        alt='The image selected by the user.'
                        fill />)}
            </div>
            <input
                className={classes.input}
                type='file'
                id={name}
                accept='image/png, image/jpeg'
                name={name}
                ref={imageInput}
                onChange={handleImageChange}
            />
            <button type='button' className={classes.button} onClick={handlePickClick}>
                Pick Image
            </button>
        </div>
    </div>
}