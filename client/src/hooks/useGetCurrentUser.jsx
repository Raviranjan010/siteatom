import React from 'react'
import {useEffect } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import {serverUrl} from '../App'
import { setUserData } from '../redux/userSlice'

const useGetCurrentUser = () => {
    const dispatch = useDispatch()

    useEffect(()=>{
        const getCurrentUser = async () => {
            try{
                const result = await axios.get(`${serverUrl}/api/user/me`,
                    {withCredentials:true})
                    // console.log(result)
                    dispatch(setUserData(result.data))
            }
            catch(error){
                console.log(error)
            }
        }
        getCurrentUser()
    },[dispatch])
}

export default useGetCurrentUser
