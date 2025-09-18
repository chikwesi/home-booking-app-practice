import {View, Text, TouchableOpacity, Image, ActivityIndicator, ScrollView} from 'react-native'
import React from 'react'
import {router, useLocalSearchParams} from "expo-router";
import {useAppwrite} from "@/lib/useAppwrite";
import {getPropertyById} from "@/lib/appwrite";
import icons from "@/constants/icons";
import {SafeAreaView} from "react-native-safe-area-context";

const Property = () => {

    const {id} = useLocalSearchParams()
    console.log(id)
    const {data, refetch, loading} = useAppwrite({
        fn: getPropertyById,
        skip: false,
        params: {id: Array.isArray(id) ? id[0] : id},
    })

    console.log(data)

    if (loading) return <ActivityIndicator size='large'/>

    return (
        <SafeAreaView className="w-full min-h-full">

            <View className='flex flex-row justify-between py-3'>
                <TouchableOpacity onPress={() => router.back()}>
                    <Image source={icons.backArrow} className='size-6'/>
                </TouchableOpacity>

                <Text>Detail</Text>
            </View>
            <ScrollView contentContainerClassName='w-full min-h-full px-2 flex flex-col justify-start'>
                <Image source={{uri: data?.image}} className='w-full h-44' resizeMode='cover'/>

                <Text>Property {id}</Text>
                <Text>{JSON.stringify(data)}</Text>
            </ScrollView>
        </SafeAreaView>

    )
}
export default Property
