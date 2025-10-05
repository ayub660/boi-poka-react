import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoreDB } from '../../Utility/addToDb';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)
import { ToastContainer, toast } from 'react-toastify';


const BookDetails = () => {
    const { id } = useParams();
    const bookId = parseInt(id);
    const data = useLoaderData();
    const singleBook = data.find(book => book.bookId === bookId);
    const { bookName, image, author, review } = singleBook;

    const handleMarkAsRead = id => {
        //store with id
        // where to store
        // arrray or colletion
        // if book already exist the show a alert
        // if book not exits then push in the collection or array
        // Swal.fire({
        //     title: "Good job!",
        //     text: "You clicked the button!",
        //     icon: "success"
        // });
        toast("Wow so easy!");
        addToStoreDB(id)
    }


    return (
        <div className=' w-2/3 mx-auto grid grid-cols-2 gap-10 p-6 '>
            <img className='w-48 rounded-shadow' src={image} alt="" />

            <div>
                <h5 className='font-bold'>{bookName}</h5>
                <ToastContainer />
                <h2 ><span className='font-boldnpm start'>Review:</span> {review}</h2>
                <p>{author}</p>
                <button onClick={() => handleMarkAsRead(id)} className="btn btn-info m-2">Mark as Read</button>
                <button className="btn btn-success m-2">Add to WishList</button>
            </div>

        </div>
    );
};

export default BookDetails;