import { View, FlatList, StyleSheet,ActivityIndicator, Text } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { fetchPosts } from "./api/posts";

export default function App(){

    const {data, isLoading, error, isError, isFetching, refetch} = useQuery({
        queryKey: ['posts'],
        queryFn: fetchPosts
    });

    if (isLoading) {
        return (
            <View style ={styles.loading}>
                <ActivityIndicator size={"large"} />
                <Text style={styles.msgLoading}>Carregando usuários...</Text>
            </View>
            
        )
    }

    if(isError){
        return(
            <View style={styles.erro}>
                <Text style={styles.msgErro}>Error ao buscar os usuários</Text>
                <Text style={styles.msgErro}>Mensagem: {error.message}</Text>
            </View>
        )
    }

    return(
        <FlatList 
            data={data}
            style={styles.center}
            keyExtractor={(item)=>item.id.toString()}
            refreshing={isFetching} //Mostra o spiner durante o refetch
            onRefresh={refetch} //Chamada automática do refetch ao puxar
            renderItem={({item})=>(
                <View style={styles.item}>
                    
                    <Text style={styles.title}>Nome: {item.name}</Text>
                    <Text style={styles.title}>E-mail: {item.email}</Text>
                    <Text style={styles.title}>Cidade: {item.address.city}</Text>
                </View>
            )}      
        />
    )

}


const styles = StyleSheet.create({
    center:{
        height: '100%'
    },
    item:{
        padding:16,
        borderBottomWidth:1,
    },
    title:{
        fontWeight:'bold',
        marginBottom:4
    },
    erro:{
        margin: 'auto',
    },
    msgErro:{
        fontSize: 15,
        color: 'red'
    },
    loading:{
        margin: 'auto'
    },
    msgLoading:{
        fontSize: 15
    }
})