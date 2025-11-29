import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
 
import {
  Text,
  TextInput,
  Button,
  Card,
  Title,
  Paragraph,
  Divider,
  Chip,
  Snackbar,
  ActivityIndicator,
  Modal,
  Portal,
  Provider as PaperProvider,
  Appbar,
  useTheme,
  Badge,
  Avatar,
  Dialog,
} from 'react-native-paper';
 
// Mock de dados
const mockDatabase = {
  cars: [
  {
    id: '1',
    model: 'Fiat Argo',
    brand: 'Fiat',
    year: '2023',
    color: 'Branco',
    price: '80.000',
    available: true,
    description: 'Hatch compacto com bom espaço interno e eficiência energética',
    image: 'https://image.webmotors.com.br/_fotos/anunciousados/gigante/2025/202510/20251007/fiat-argo-1.3-firefly-flex-trekking-manual-wmimagem02004709964.jpg?s=fill&w=1920&h=1440&q=75'
  },
  {
    id: '2',
    model: 'Chevrolet Onix',
    brand: 'Chevrolet',
    year: '2023',
    color: 'Prata',
    price: '85.000',
    available: true,
    description: 'Hatch popular com boa tecnologia e desempenho',
    image: 'https://revistacarro.com.br/wp-content/uploads/2024/05/WhatsApp-Image-2024-05-10-at-14.27.12-980x735.jpeg%27'
  },
  {
    id: '3',
    model: 'Volkswagen Nivus',
    brand: 'Volkswagen',
    year: '2023',
    color: 'Vermelho',
    price: '120.000',
    available: true,
    description: 'SUV compacto com design moderno e tecnologia avançada',
    image: 'https://www.minutoseguros.com.br/blog/wp-content/uploads/2024/07/nivus-e1722473205936.jpg'
  },
  {
    id: '4',
    model: 'Hyundai HB20',
    brand: 'Hyundai',
    year: '2023',
    color: 'Preto',
    price: '78.000',
    available: true,
    description: 'Hatch compacto com design arrojado e conectividade',
    image: 'https://hyundai.com.br/content/dam/hmb/product-page/novo-hyndai-hb20/design/features/modal/desktop/02-design_lanternas_desk.webp%27'
  },
  {
    id: '5',
    model: 'Toyota Corolla',
    brand: 'Toyota',
    year: '2023',
    color: 'Cinza',
    price: '150.000',
    available: true,
    description: 'Sedan médio com conforto, tecnologia e durabilidade',
    image: 'https://revistacarro.com.br/wp-content/uploads/2024/01/WhatsApp-Image-2024-01-24-at-10.45.42.jpeg'
  },
  {
    id: '6',
    model: 'Jeep Renegade',
    brand: 'Jeep',
    year: '2023',
    color: 'Verde',
    price: '140.000',
    available: true,
    description: 'SUV robusto com tração 4x4 e estilo marcante',
    image: 'https://quatrorodas.abril.com.br/wp-content/uploads/2024/07/Jeep-Renegade-Willys-2025-1.jpg?quality=70&strip=info%27'
  },
  {
    id: '7',
    model: 'Ford Ranger',
    brand: 'Ford',
    year: '2023',
    color: 'Azul',
    price: '220.000',
    available: true,
    description: 'Picape média com potência e capacidade de carga',
    image: 'https://quatrorodas.abril.com.br/wp-content/uploads/2023/06/Nova-Ford-Ranger-testada-por-QUATRO-RODAS-1.jpg?crop=1&resize=1212,909%27'
  },
  {
    id: '8',
    model: 'Honda Civic',
    brand: 'Honda',
    year: '2023',
    color: 'Branco',
    price: '180.000',
    available: true,
    description: 'Sedan esportivo com design sofisticado e desempenho',
    image: 'https://www.infomoney.com.br/wp-content/uploads/2019/06/honda-civic-1.jpg?w=900&quality=70&strip=all%27'
  },
  {
    id: '9',
    model: 'Renault Kwid',
    brand: 'Renault',
    year: '2023',
    color: 'Laranja',
    price: '60.000',
    available: true,
    description: 'Hatch compacto e econômico, ideal para cidade',
    image: 'https://www.globorenault.com.br/imagens/img_veic/veiculo-renault-666.png'
  },
  {
    id: '10',
    model: 'Nissan Kicks',
    brand: 'Nissan',
    year: '2023',
    color: 'Vermelho',
    price: '130.000',
    available: true,
    description: 'SUV compacto com design moderno e espaço interno',
    image: 'https://www.autoo.com.br/fotos/2021/2/1280_960/nissan_kicks_2022_1_25022021_47336_1280_960.jpg?w=1140%22%27'
  },
  {
    id: '11',
    model: 'Volkswagen Gol',
    brand: 'Volkswagen',
    year: '2023',
    color: 'Prata',
    price: '70.000',
    available: true,
    description: 'Hatch popular com mecânica confiável e baixo custo',
    image: 'https://thegarage.com.br/wp-content/uploads/2022/02/1993-gol-gt-2000i-a-venda-sao-paulo-for-sale-the-garage-classicos-38-scaled.jpg%27'
  },
  {
    id: '12',
    model: 'Chevrolet Tracker',
    brand: 'Chevrolet',
    year: '2023',
    color: 'Branco',
    price: '135.000',
    available: true,
    description: 'SUV compacto com tecnologia e eficiência',
    image: 'https://www.chevrolet.com.br/content/dam/chevrolet/mercosur/brazil/portuguese/index/cars/tracker/2023/01-images/2023-tracker-1.jpg%27'
  },
  {
    id: '13',
    model: 'Fiat Strada',
    brand: 'Fiat',
    year: '2023',
    color: 'Vermelho',
    price: '95.000',
    available: true,
    description: 'Picape compacta versátil e econômica',
    image: 'https://www.fiat.com.br/content/dam/fiat/br/veiculos/strada/2023/galeria/strada-galeria-01.jpg'
  },
  {
    id: '14',
    model: 'Toyota Hilux',
    brand: 'Toyota',
    year: '2023',
    color: 'Cinza',
    price: '250.000',
    available: true,
    description: 'Picape robusta com alta capacidade off-road',
    image: 'https://www.toyota.com.br/sites/default/files/styles/large/public/2022-04/1-hilux-2022.png'
  },
  {
    id: '15',
    model: 'Hyundai Creta',
    brand: 'Hyundai',
    year: '2023',
    color: 'Azul',
    price: '145.000',
    available: true,
    description: 'SUV médio com design moderno e tecnologia',
    image: 'https://www.hyundai.com.br/content/dam/hyundai/br/images/carros/creta/galeria/exterior/creta-exterior-01.jpg%27'
  },
  {
    id: '16',
    model: 'Ford EcoSport',
    brand: 'Ford',
    year: '2023',
    color: 'Prata',
    price: '110.000',
    available: true,
    description: 'SUV compacto com bom espaço interno',
    image: 'https://www.ford.com.br/content/dam/gux/br/vehicles/ecosport/2023/gallery/exterior/ecosport-galeria-01.jpg%27'
  },
  {
    id: '17',
    model: 'Jeep Compass',
    brand: 'Jeep',
    year: '2023',
    color: 'Preto',
    price: '190.000',
    available: true,
    description: 'SUV premium com tecnologia 4x4 e conforto',
    image: 'https://www.jeep.com.br/content/dam/jeep/products/675/compass/2023/gallery/compass-galeria-01.jpg'
  },
  {
    id: '18',
    model: 'Volkswagen T-Cross',
    brand: 'Volkswagen',
    year: '2023',
    color: 'Amarelo',
    price: '125.000',
    available: true,
    description: 'SUV urbano com design jovem e conectividade',
    image: 'https://cdn.motor1.com/images/mgl/1XqXe/s3/volkswagen-t-cross-2023.jpg'
  },
  {
    id: '19',
    model: 'Chevrolet S10',
    brand: 'Chevrolet',
    year: '2023',
    color: 'Branco',
    price: '240.000',
    available: true,
    description: 'Picape robusta com alta capacidade de carga',
    image: 'https://www.chevrolet.com.br/content/dam/chevrolet/mercosur/brazil/portuguese/index/cars/s10/2023/01-images/2023-s10-1.jpg%27'
  },
  {
    id: '20',
    model: 'Renault Duster',
    brand: 'Renault',
    year: '2023',
    color: 'Cinza',
    price: '105.000',
    available: true,
    description: 'SUV rústico com bom desempenho off-road',
    image: 'https://www.renault.com.br/content/dam/renault/br/veiculos/duster/2023/galeria/duster-galeria-01.jpg%27'
  },
  {
    id: '21',
    model: 'Nissan Versa',
    brand: 'Nissan',
    year: '2023',
    color: 'Prata',
    price: '90.000',
    available: true,
    description: 'Sedan compacto com bom espaço interno e conforto',
    image: 'https://www.nissan.com.br/content/dam/nissan/latam/brazil/vehicles/versa/2023/overview/versa-overview-01.jpg%27'
  },
  {
    id: '22',
    model: 'Fiat Toro',
    brand: 'Fiat',
    year: '2023',
    color: 'Vermelho',
    price: '140.000',
    available: true,
    description: 'Picape média com estilo urbano e versatilidade',
    image: 'https://www.fiat.com.br/content/dam/fiat/br/veiculos/toro/2023/galeria/toro-galeria-01.jpg'
  },
  {
    id: '23',
    model: 'Toyota Yaris',
    brand: 'Toyota',
    year: '2023',
    color: 'Branco',
    price: '95.000',
    available: true,
    description: 'Hatch compacto com tecnologia e eficiência',
    image: 'https://www.toyota.com.br/sites/default/files/styles/large/public/2022-04/1-yaris-2022.png'
  },
  {
    id: '24',
    model: 'Honda HR-V',
    brand: 'Honda',
    year: '2023',
    color: 'Azul',
    price: '160.000',
    available: true,
    description: 'SUV compacto com design premium e espaço',
    image: 'https://www.honda.com.br/automoveis/sites/hab/files/2022-04/hr-v_ex_22_0.png'
  },
  {
    id: '25',
    model: 'Volkswagen Saveiro',
    brand: 'Volkswagen',
    year: '2023',
    color: 'Prata',
    price: '100.000',
    available: true,
    description: 'Picape compacta resistente e econômica',
    image: 'https://cdn.motor1.com/images/mgl/1XqXe/s3/volkswagen-saveiro-2023.jpg'
  },
  {
    id: '26',
    model: 'Chevrolet Spin',
    brand: 'Chevrolet',
    year: '2023',
    color: 'Preto',
    price: '110.000',
    available: true,
    description: 'Minivan versátil com espaço para família',
    image: 'https://www.chevrolet.com.br/content/dam/chevrolet/mercosur/brazil/portuguese/index/cars/spin/2023/01-images/2023-spin-1.jpg%27'
  },
  {
    id: '27',
    model: 'Hyundai Tucson',
    brand: 'Hyundai',
    year: '2023',
    color: 'Cinza',
    price: '200.000',
    available: true,
    description: 'SUV médio premium com tecnologia avançada',
    image: 'https://www.hyundai.com.br/content/dam/hyundai/br/images/carros/tucson/galeria/exterior/tucson-exterior-01.jpg%27'
  },
  {
    id: '28',
    model: 'Ford Maverick',
    brand: 'Ford',
    year: '2023',
    color: 'Laranja',
    price: '170.000',
    available: true,
    description: 'Picape compacta híbrida e econômica',
    image: 'https://www.ford.com.br/content/dam/gux/br/vehicles/maverick/2023/gallery/exterior/maverick-galeria-01.jpg%27'
  },
  {
    id: '29',
    model: 'Jeep Commander',
    brand: 'Jeep',
    year: '2023',
    color: 'Preto',
    price: '280.000',
    available: true,
    description: 'SUV grande com motor híbrido e luxo',
    image: 'https://www.jeep.com.br/content/dam/jeep/products/677/commander/2023/gallery/commander-galeria-01.jpg%27'
  },
  {
    id: '30',
    model: 'Volkswagen Polo',
    brand: 'Volkswagen',
    year: '2023',
    color: 'Azul',
    price: '90.000',
    available: true,
    description: 'Hatch compacto com tecnologia e desempenho',
    image: 'https://cdn.motor1.com/images/mgl/1XqXe/s3/volkswagen-polo-2023.jpg'
  }
]
};
 
//Simulacao de API
const time = 10000
 
const api = {
 
 
  getCars: () => new Promise(resolve => {
    setTimeout(() => resolve({ cars: [...mockDatabase.cars] }), 500);
  }),
  addCar: (car) => new Promise(resolve => {
     console.log("Chamando api");
    const newCar = { ...car, id: Date.now().toString() };
    mockDatabase.cars.push(newCar);
    setTimeout(() => resolve(newCar), 500);
  }),
  updateCar: (id, car) => new Promise(resolve => {
     console.log("Chamando api");
    const index = mockDatabase.cars.findIndex(c => c.id === id);
    if (index !== -1) {
      mockDatabase.cars[index] = { ...car, id };
    }
    setTimeout(() => resolve(), 500);
  }),
  deleteCar: (id) => new Promise(resolve => {
     console.log("Chamando api");
    mockDatabase.cars = mockDatabase.cars.filter(c => c.id !== id);
    setTimeout(() => resolve(), 500);
  }),
};
 
 
 
const { width } = Dimensions.get('window');
 
const App = () => {
 
  const theme = useTheme();
 
  const [model, setModel] = useState("");
  const [brand, setBrand] = useState("");
  const [year, setYear] = useState("");
  const [color, setColor] = useState("");
  const [price, setPrice] = useState("");
  const [available, setAvailable] = useState(true);
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(false);
  const [snackBar, setSnackBarVisible] = useState(false);
  const [snackBarMessage, setSnackBarMessage] = useState("");
  const [refreshing, setRefreshing] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
 
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [pendingDeleteId, setpPendingDeleteId] = useState(null);
 
  const fetchCars = async () => {
    console.log("Fetch Cars ok!")
    try{
      setLoading(true)
      setRefreshing(true)
      const data = await api.getCars();
      setCars(data.cars);
    }catch( error ){
      console.log("Erro ao buscar carros: ", error)
      showSnackBar("Erro ao buscar carros: ")
    }finally{
      setLoading(false)
      setRefreshing(false)
    }
    
  };
 
  useEffect( () => {
    console.log("chamou o use effect")
    fetchCars();
  }, [] );
 
  const showSnackBar = (message) => {
    setSnackBarMessage(message);
    setSnackBarVisible(true);
  }
 
  const filteredCars = cars.filter( car =>
      car.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );
 
  const handleEdit = (car) => {
    console.log("EDITANDO SAPOHA")
    setModel(car.model)
    setBrand(car.brand)
    setYear(car.year)
    setColor(car.color)
    setPrice(car.price)
    setDescription(car.description)
    setImage(car.image)
    setEditingId(car.id)
    setVisible(true)
  }
 
  const handleSubmit = async () => {
    if( !model || !brand || !year || !price ){
      showSnackBar("Preencha todos os campos obrigatorios!");
      return;
    }
 
    const carData = {
      model,
      brand,
      year,
      color,
      price,
      description,
      image,
      available,
    };
 
    try{
      if(editingId){
 
        await api.updateCar(editingId, carData);
        showSnackBar("Carro Atualizado com sucesso!")
 
      }else{
        console.log("called addCar inside handle Submit")
        await api.addCar(carData);
        showSnackBar("Carro cadastrado com sucesso!")
 
      }
      fetchCars();
      clearForm();
      setVisible(false)
 
    }catch( error ){
      console.log("Erro ao salvar veiculo. ", error);
      showSnackBar("Erro ao salvar Carro");
    }
  };
 
  const clearForm = () => {
    setModel("")
    setBrand("")
    setYear("")
    setColor("")
    setPrice("")
    setDescription("")
    setImage("")
    setEditingId(null)
    setVisible(false)
  }
 
  const handleDelete = (id) =>{
    console.log("DELETE CALLED!!!")
    Alert.alert(
      'Confirmação de Exclusão',
      'Tem certeza que deseja excluir o registro?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Excluir',
          onPress: async () =>{
            try{
              await api.deleteCar(id);
              fetchCars();
              showSnackBar(" Carro excluido com sucesso!")
            }catch( error ){
              console.log('Erro ao excluir carro: ' + id, error)
              showSnackBar("Erro ao Excluir Carro!")
            }
          },
          style: 'destructive',
        },
      ]
    );
  };
 
 
  
 
  const renderItem = ({ item }) => {
  return (
    <Card style={styles.card} elevation={3}>
      <Card.Cover source={{ uri: item.image }} style={styles.cardCover} />
      <Card.Content style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <View>
            <Title style={styles.carTitle}>{item.model}</Title>
            <Paragraph style={styles.carSubtitle}>
              {item.brand} - {item.color} - {item.year}
            </Paragraph>
          </View>
          <Badge
            size={24}
            style={[
              styles.badge,
              item.available ? styles.availableBadge : styles.unavailableBadge,
            ]}
          >
            {item.available ? '✔' : '✗'}
          </Badge>
        </View>
        <View style={styles.priceContainer}>
          <Text style={styles.priceText}>R$ {item.price}</Text>
        </View>
        {item.description && (
          <Paragraph style={styles.description} numberOfLines={2}>
            {item.description}
          </Paragraph>
        )}
      </Card.Content>
 
      <Card.Actions style={styles.cardActions}>
        <Button
          mode="outlined"
          onPress={() => handleEdit(item)}
          style={styles.actionButton}
          labelStyle={styles.actionButtonLabel}
        >
          Editar
        </Button>
        <Button
          mode="contained"
          onPress={() => {setpPendingDeleteId(item.id); setConfirmVisible(true);}}
          style={[styles.actionButton, styles.deleteButton]}
          labelStyle={styles.actionButtonLabel}
        >
          Excluir
        </Button>
      </Card.Actions>
    </Card>
  );
};
 
  const carData = {
    model,
    brand,
    year,
    color,
    price,
    description,
    image,
    available
  }
 
  return (
    <PaperProvider>
      <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
        <Appbar.Header>
          <Appbar.Content
            title="Aluguel de Carros"
            titleStyle={styles.appbarTitle}
          />
          <Appbar.Action
            icon="plus"
            onPress = {() => setVisible(true)}
            color = {theme.colors.onPrimary}
          />
        </Appbar.Header>
        <View style={styles.searchContainer}>
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchInput}
          mode="outlined"
          left={<TextInput.icon icon="magnify" />}
          outlineColor="transparent"
          activeOutlineColor= {theme.colors.primary}
        />  
        </View>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator animating={true} size="large"/>
          </View>
        ) : (
          <FlatList
          data={filteredCars}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          refreshing={refreshing}
          onRefresh={fetchCars}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Avatar.Icon
                icon="car-off"
                size={80}
                style={styles.emptyIcon}
              />
              <Text style={styles.emptyText}>Nenhum porra de carro encontrado</Text>
              <Button
                mode="contained"
                onPress={() => setVisible(true)}
                style={styles.emptyButton}
                >
                Adicionar Carro
                </Button>
            </View>
          }
          />
        )}
 
        <Portal>
        <Dialog visible={confirmVisible} onDismiss={ () => setConfirmVisible(false)}>
          <Dialog.Title>Conformação exclusão</Dialog.Title>
          <Dialog.Content>
            <Paragraph>Tem certeza que deseja Excluir o carro?</Paragraph>
          </Dialog.Content>
          <Dialog.Actions>
      <Button onPress={() => setConfirmVisible(false)}>Cancelar</Button>
      <Button
        onPress={async () => {
          try {
            await api.deleteCar(pendingDeleteId);
            await fetchCars();
            showSnackBar("Carro excluído com sucesso!");
          } catch (e) {
            console.log('Erro ao excluir', e);
            showSnackBar("Erro ao excluir carro!");
          } finally {
            setConfirmVisible(false);
            setPendingDeleteId(null);
          }
        }}
      >
        Excluir
      </Button>
    </Dialog.Actions>
        </Dialog>
 
          <Modal
            visible={visible}
            onDismiss={() => {
              clearForm();
              setVisible(false);
            }}
            contentContainerStyle={styles.modalContainer}
          >
            <Card style={styles.modalCard}>
              <Card.Title
              title={editingId ? "Editar Carro" : "Incluir Carro"}
              titleStyle={styles.modalTitle}
              right={() => (
                <Button
                 icon="close"
                 onPress={() => {
                   clearForm();
                 }}
                 />
              )}
            />
            <Card.Content>
              <TextInput
              label = "Modelo"
              value = {model}
              onChangeText = {setModel}
              style={styles.input, styles.flexInput}
              mode="outlined"
              left={<TextInput.Icon icon="car"/>}
              />
 
              <TextInput
              label = "Marca"
              value = {brand}
              onChangeText = {setBrand}
              style={styles.input, styles.flexInput}
              mode="outlined"
              left={<TextInput.Icon icon="factory"/>}
              />
 
              <View style={styles.rowInputs}>
                <TextInput
                label = "Ano"
                value = {year}
                onChangeText = {setYear}
                style={styles.input, styles.flexInput}
                mode="outlined"
                keyboardType="numeric"
                left={<TextInput.Icon icon="calendar"/>}
                />
 
                <TextInput
                label = "Cor"
                value = {color}
                onChangeText = {setColor}
                style={styles.input, styles.flexInput}
                mode="outlined"
                left={<TextInput.Icon icon="palette"/>}
                />
              </View>
              <TextInput
              label = "Preço (R$) "
              value = {price}
              onChangeText = {setPrice}
              style={styles.input, styles.flexInput}
              mode="outlined"
              keyboardType="numeric"
              left={<TextInput.Affix text="R$"/>}
              />
 
              <TextInput
              label = "URL da Imagem"
              value = {image}
              onChangeText = {setImage}
              style={styles.input, styles.flexInput}
              mode="outlined"
              left={<TextInput.Icon icon="image"/>}
              />
 
              <View style={styles.switchContainer}>
                <Text style={styles.switchLabel}>
                  Disponível para Locação
                </Text>
 
                <TouchableOpacity
                  onPress={() =>{
                    setAvailable(!available)
                  }}
                  style={[
                    styles.toggleButton,
                    available ? styles.toggleOn : styles.toggleOff,
                  ]}
                >
                  <Text style={styles.toggleText}>
                    {available ? "DISPONÍVEL": "INDISPONÍVEL"}
                  </Text>
                </TouchableOpacity>
              </View>
              
            </Card.Content>
            <Card.Actions  style={styles.modalActions}>
              <Button  
                mode="outlined"
                onPress={() => {
                  clearForm();
                  setVisible(false)
                }}
                style={styles.modalButton}
              >
              Cancelar
              </Button>
              <Button
                mode="contained"
                onPress={handleSubmit}
                style={styles.modalButton}
               >
               {editingId ? "Atualizar" : "Cadastrar" }
              </Button>
            </Card.Actions>
 
          </Card>
 
          </Modal>
        </Portal>
 
      
        <Snackbar
          visible={snackBar}
          onDismiss={() => setSnackBarVisible(false)}
          duration={3000}
          style={styles.snackbar}
          action={{
            label: 'OK',
            onPress: () => setSnackBarVisible(false),
          }}
        >
          {snackBarMessage}
        </Snackbar>
        </View>
    </PaperProvider>
  );
};
 
export default App;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  appbarTitle: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  searchContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  searchInput: {
    backgroundColor: 'white',
    borderRadius: 8,
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  card: {
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  cardCover: {
    height: 180,
  },
  cardContent: {
    paddingTop: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  carTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    lineHeight: 24,
  },
  carSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  badge: {
    alignSelf: 'center',
  },
  availableBadge: {
    backgroundColor: '#4CAF50',
  },
  unavailableBadge: {
    backgroundColor: '#F44336',
  },
  priceContainer: {
    marginVertical: 8,
  },
  priceText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  description: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  },
  cardActions: {
    justifyContent: 'flex-end',
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  actionButton: {
    borderRadius: 8,
    marginLeft: 8,
  },
  actionButtonLabel: {
    fontSize: 14,
  },
  deleteButton: {
    backgroundColor: '#F44336',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyIcon: {
    backgroundColor: 'transparent',
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
  },
  emptyButton: {
    borderRadius: 8,
  },
  modalContainer: {
    padding: 16,
  },
  modalCard: {
    borderRadius: 12,
  },
  modalTitle: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  input: {
    marginBottom: 12,
    backgroundColor: 'white',
  },
  rowInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  flexInput: {
    flex: 1,
    marginRight: 8,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingVertical: 8,
  },
  switchLabel: {
    fontSize: 14,
    color: '#555',
  },
  toggleButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 120,
  },
  toggleOn: {
    backgroundColor: '#4CAF50',
  },
  toggleOff: {
    backgroundColor: '#F44336',
  },
  toggleText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  modalActions: {
    justifyContent: 'flex-end',
    padding: 8,
  },
  modalButton: {
    borderRadius: 8,
    marginLeft: 8,
  },
  snackbar: {
    marginBottom: 16,
    marginHorizontal: 16,
    borderRadius: 8,
  },
});
 
 