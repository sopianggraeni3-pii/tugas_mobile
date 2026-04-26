// lib/providers/product_provider.dart
import 'package:flutter/material.dart';
import '../models/product_model.dart';
import '../services/product_service.dart';

class ProductProvider with ChangeNotifier {
  List<ProductModel> _products = [];
  bool _isLoading = true;

  // Getter supaya data bisa dibaca oleh Screen
  List<ProductModel> get products => _products;
  bool get isLoading => _isLoading;

  Future<void> getProducts() async {
    _isLoading = true;
    notifyListeners(); // Beritahu UI untuk muter loading

    try {
      // Panggil Service
      _products = await ProductService().fetchProducts();
    } catch (e) {
      debugPrint(e.toString());
    }

    _isLoading = false;
    notifyListeners(); // Beritahu UI kalau data sudah ada, stop loading
  }
}
