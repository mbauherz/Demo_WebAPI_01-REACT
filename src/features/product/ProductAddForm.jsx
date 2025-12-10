import { useActionState } from 'react';
import { AddProduct } from '../../services/product.service';

 const initialState = {
    message :null
 }
export default function ProductAddForm() {

  

    const addAction = async (state, formData) => {
        // recup les données du form
        const productToAdd = Object.fromEntries(formData.entries());
        try{
// appel le service pr faire la requete
        const result = await AddProduct(productToAdd);

        //modification du state après la requete
        return {message : `Nouveau produit ajouté avec l'id ${result.id}`};
    }
    catch {
        return {message : `erreur ajout du produit ${result.id}`};
    }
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