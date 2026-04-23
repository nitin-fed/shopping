package com.example.products.service;

import com.example.products.model.Products;
import com.example.products.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productsRepository;

    public List<Products> getAllProducts() {
        return productsRepository.findAll();

    }
}
