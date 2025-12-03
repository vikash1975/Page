import React, { useEffect, useState } from 'react'
import axios from 'axios';

const MessageList = () => {
    const [messages,setMessages]=useState([]);

      useEffect(()=>{
       axios.get('https://pager-9cc3f-default-rtdb.asia-southeast1.firebasedatabase.app/message.json')
        .then(response=>{
          console.log(response.data);
          let messageList=[];
          for(let messageId in  response.data){
            messageList.push(response.data[messageId])
          }
          // console.log(messageList);
          messageList.reverse();
          let messageListDisplay=messageList.slice(0,5);
          setMessages(messageListDisplay);
          
        })
        
      // if(response.data!=null || response.data!=undefined || response.data!={}){
      //   let messageList=[];
      //   for(let key in response.data){
      //     messageList.push(data[key])
      //   }
      //   console.log(messageList);
        
      // }

    

      
    },[])
  return (
    <div className='message-container'>
      {messages.length > 0 && messages.map(message=>{
        return (
        <div className='message-card'>
          <div className="user-name">{message.name}</div>
          <div className="user-message">{message.message}</div>
        </div>)
      })}
      
    </div>
  )
}

export default MessageList