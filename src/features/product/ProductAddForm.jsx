import { useActionState } from 'react';

 const initialState = {
    message :null
 }
export default function ProductAddForm() {

  

    const addAction = async (state, formData) => {
        return state;
    }
const [state, handleAdd, isPending] = useActionState(addAction, initialState);
    
    return (
        <>
<form action={handleAdd}>
    <h2>ajouter un produit</h2>
<div>
    <label htmlFor="p-name">nom du produit :</label>
    <input id='p-name' type="text" name='name' required />
</div>
<div>
    <label htmlFor="p-desc">description :</label>
    <input id='p-desc' type="text" name='description' />
</div>
<div>
    <label htmlFor="p-price">prix :</label>
    <input id='p-price' type="number" name='price' required />
</div>
<button type='submit'>ajouter le produit</button>
</form>
{state.message && (<P>{message}</P>)}

  </>  )


}