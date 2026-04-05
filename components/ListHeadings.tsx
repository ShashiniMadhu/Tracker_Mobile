import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'

const ListHeadings = ({title}: ListHeadingProps) => {
  return (
    <View className='list-head'>
      <Text className="list-title">{title}</Text>

      <TouchableOpacity>
        <Text className="list-acgtion-text">View All</Text>
      </TouchableOpacity>
    </View>
  )
}

export default ListHeadings