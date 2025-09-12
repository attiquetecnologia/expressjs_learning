import React, { useState, useEffect } from 'react';

const AddressList = () => {
  const [addresses, setAddresses] = useState([]);
  const [newAddress, setNewAddress] = useState({
    street: '',
    cep: '',
    neighborhood: '',
    city: '',
    state: ''
  });

  const apiUrl = 'http://localhost:3001/addresses';

  // Função para buscar os endereços na API
  const fetchAddresses = async () => {
    try {
      const response = await fetch(apiUrl);
      if (!response.ok) {
        throw new Error('Falha ao buscar os endereços');
      }
      const data = await response.json();
      setAddresses(data);
    } catch (error) {
      console.error("Erro:", error);
    }
  };

  // Carrega os endereços quando o componente é montado
  useEffect(() => {
    fetchAddresses();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewAddress(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newAddress),
      });

      if (!response.ok) {
        throw new Error('Falha ao adicionar o endereço');
      }

      setNewAddress({
        street: '',
        cep: '',
        neighborhood: '',
        city: '',
        state: ''
      });
      fetchAddresses(); // Recarrega a lista após adicionar um novo endereço
    } catch (error) {
      console.error("Erro:", error);
    }
  };

  return (
    <div>
      <h1>Cadastro de Endereços</h1>

      {/* Formulário para adicionar novo endereço */}
      <form onSubmit={handleFormSubmit}>
        <h3>Adicionar Novo Endereço</h3>
        <input type="text" name="street" value={newAddress.street} onChange={handleInputChange} placeholder="Logradouro" required />
        <input type="text" name="cep" value={newAddress.cep} onChange={handleInputChange} placeholder="CEP" required />
        <input type="text" name="neighborhood" value={newAddress.neighborhood} onChange={handleInputChange} placeholder="Bairro" required />
        <input type="text" name="city" value={newAddress.city} onChange={handleInputChange} placeholder="Cidade" required />
        <input type="text" name="state" value={newAddress.state} onChange={handleInputChange} placeholder="Estado" required />
        <button type="submit">Salvar Endereço</button>
      </form>

      <hr />

      {/* Lista de endereços existentes */}
      <h2>Endereços Cadastrados</h2>
      <ul>
        {addresses.length > 0 ? (
          addresses.map(address => (
            <li key={address.id}>
              <strong>ID:</strong> {address.id} <br />
              <strong>Endereço:</strong> {address.street}, {address.neighborhood}, {address.city} - {address.state}, CEP: {address.cep}
            </li>
          ))
        ) : (
          <p>Nenhum endereço cadastrado.</p>
        )}
      </ul>
    </div>
  );
};

export default AddressList;