import axios from 'axios';

export async function AddProduct(data) {
    const reponse = await axios.post('url+/api/product', data);
    return reponse.data
}