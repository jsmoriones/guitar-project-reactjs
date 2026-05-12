import { useState, useEffect, useMemo } from 'react'
import { db } from "../data/db";
import type { CartItem, Guitar, GuitarID } from "../types/index";


export const useCart = () => {

    const initialCart = () : CartItem[] => {
        const localStorageCart = localStorage.getItem('cart')
        return localStorageCart ? JSON.parse(localStorageCart) : []
    }
    
    const [data] = useState(db)
    const [cart, setCart] = useState( initialCart )
    
    const MIN_ITEMS = 1
    const MAX_ITEMS = 5
    
    useEffect(() => { // useEffect se ejecuta una vez cada que se inicia el componente(osea cada que se refresca inicia el componente como lo indicamos en el state)
        localStorage.setItem('cart', JSON.stringify(cart))
    }, [cart])
    
    function removeToCart(id : GuitarID){
        setCart(prevCart => prevCart.filter(guitar => guitar.id !== id))
    }
    
    function increaseQuantity(id : GuitarID){
        /*const itemSelect = cart.findIndex(guitar => guitar.id === id)
        const cartUpdate = [...cart]
        cartUpdate[itemSelect].quantity++
        setCart(cartUpdate)*/
        const updateCart = cart.map(item => {
          if(item.id === id && item.quantity < MAX_ITEMS){
            return {
              ...item,
              quantity: item.quantity + 1
            }
          }
          return item
        })
        setCart(updateCart)
    }
    
    function decrementQuantity(id : GuitarID){
        const updateCart = cart.map(item => {
          if(item.id === id && item.quantity > MIN_ITEMS){
            return {
              ...item,
              quantity: item.quantity - 1
            }
          }
          return item
        })
        setCart(updateCart)
    }
    
    function clearCart(){
        setCart([])
    }
    
    function addToCart(item : Guitar){
        const itemExists = cart.findIndex(guitar => guitar.id === item.id) //Con este metodo puedo filtrar un elemento segun la condicion que yo le ingrese - me devolvera la posicion que se encuentra el elemento O me devolvera un -1 si no existe
        if(itemExists >= 0){ // Es cuando ya existe la guitarra en el State
          if(cart[itemExists].quantity >= MAX_ITEMS) return
          console.log("YA existe");
          const updateCart = [...cart] //se almacena en una variable para no afectar el arreglo de cart
          updateCart[itemExists].quantity++
          setCart(updateCart)
        }else{ // Agrega la guitarra al State porque no existe
          const newItem : CartItem = {...item, quantity : 1}
          setCart([...cart, newItem])
        }
    }

    const isEmpty = useMemo( () => cart.length < 1, [cart] ) //Con useMemo, aplico el cambio al objeto/arreglo que le indico en el segundo parametro.
    const pagoTotal = useMemo( () => cart.reduce((ac, item) => {return ac + (item.price * item.quantity)}, 0), [cart] )
    
    return {
      data,
      cart,
      removeToCart,
      increaseQuantity,
      decrementQuantity,
      clearCart,
      addToCart,
      isEmpty,
      pagoTotal
    }
}
