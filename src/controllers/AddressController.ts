import { Request, Response } from "express";
import { getRepository } from "typeorm";
import { Address } from "../entities/Address";

class AddressController {
  async index(request: Request, response: Response) {
    const repository = getRepository(Address);
    const addresses = await repository.find();
    return response.json(addresses);
  }

  async show(request: Request, response: Response) {
    const repository = getRepository(Address);
    const { id } = request.params;
    // const address = await repository.findOne(id);
    const address = await repository.findOne({ where: { id: Number(id) } });


    if (!address) {
      return response.status(404).json({ message: "Endereço não encontrado" });
    }

    return response.json(address);
  }

  async create(request: Request, response: Response) {
    const repository = getRepository(Address);
    const { street, cep, neighborhood, city, state } = request.body;
    const newAddress = repository.create({ street, cep, neighborhood, city, state });
    await repository.save(newAddress);
    return response.status(201).json(newAddress);
  }

  async update(request: Request, response: Response) {
    const repository = getRepository(Address);
    const { id } = request.params;
    const address = await repository.findOne({ where: { id: Number(id) } });

    if (!address) {
      return response.status(404).json({ message: "Endereço não encontrado" });
    }

    repository.merge(address, request.body);
    await repository.save(address);

    return response.json(address);
  }

  async destroy(request: Request, response: Response) {
    const repository = getRepository(Address);
    const { id } = request.params;
    const address = await repository.findOne({ where: { id: Number(id) } });

    if (!address) {
      return response.status(404).json({ message: "Endereço não encontrado" });
    }

    await repository.delete(id);
    return response.status(204).send();
  }
}

export default new AddressController();