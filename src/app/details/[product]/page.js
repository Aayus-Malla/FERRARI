"use client";

import { useParams, useRouter } from 'next/navigation';
import Navbar from "../../components/Navbar";
import SkeletonImage from "../../components/SkeletonImage";
import { perfumeData } from "../../data/perfumes";
import {motion} from 'motion/react';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();

  const productId = params.product;
  const product = perfumeData[productId];

  if (!product) {
    return (
      <div className="text-center mt-5">
        <h1>Product "{productId}" Not Found</h1>
        <button onClick={() => router.push('/')} className="btn btn-primary mt-3">Go Home</button>
      </div>
    );
  }

  return (
    <div>
      
      <Navbar />

      <motion.div 
      initial={{ opacity: 0, y: -100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
      className="pppp-ni container">
        <button onClick={() => router.back()} className="btn btn-danger mt-5">← Go Back</button>
      </motion.div>

      <div className="n container mt-5">
        <div className="row align-items-center">
          <div className="col-md-6">
            <motion.div 
            initial={{ opacity: 0, x: -100 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1.1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
            className="n-me">
              <div
                className="n-me"
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '4 / 3', // or height: '400px'
                  borderRadius: '15px',
                  overflow: 'hidden',
                }}
              >
                <SkeletonImage
                  key={product.image}
                  src={product.image}
                  alt={product.title || productId}
                  className="product-image"
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  style={{
                    objectFit: 'cover',
                    objectPosition: product.objectPosition || 'center',
                  }}
                  loading="eager"
                />
              </div>
            </motion.div>
          </div>
          <div className="col-md-6 text-dark">
            <motion.div
            initial={{ opacity: 0, x: 100 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1.1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
            className="n-me2">
              <h1 className="n-me3 fw-bold mt-3 mb-0" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                {product.title}
              </h1>
              <div className="no-no mt-3 fw-bold" style={{ fontFamily: 'Gruppo, sans-serif' }}>
                {product.subtitle}
              </div>
              <h3 className="n-me4 mt-3 fw-bold" style={{ fontFamily: 'Gruppo, sans-serif' }}>
                {product.price}
              </h3>
              <p className="mt-4 fw-bold" style={{ opacity: '0.8', fontFamily: 'Gruppo, sans-serif' }}>
                {product.description}
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      <div
        className="love5 mt-5 mb-1 container-fluid p-0"
        style={{ backgroundColor: 'black', fontFamily: 'Orbitron, sans-serif', fontSize: '0.8rem' }}
      >
        <div className="footer">
          <div className='c container'>
            <div className="row">
              <div className="row gx-0">
                <div className="col-md-3">
                  <div className="futer p-5" style={{ color: '#F0EBE3' }}>
                    <div className="help mb-3 fs-6" style={{ color: '#84172C' }}>RACING</div>
                    <p className="mb-2">SF-26</p>
                    <p className="mb-2">Charles Leclerc</p>
                    <p className="mb-2">Hypercar</p>
                    <p className="mb-2">Hypersail</p>
                    <p className="mb-0">Esports</p>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="futer p-5" style={{ color: '#F0EBE3' }}>
                    <div className="help mb-3 fs-6" style={{ color: '#84172C' }}>SPORTS CARS</div>
                    <p className="mb-2">Range</p>
                    <p className="mb-2">Configure your Ferrari</p>
                    <p className="mb-2">MyFerrari</p>
                    <p className="mb-2">Dealers</p>
                    <p className="mb-0">Recall information</p>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="futer p-5" style={{ color: '#F0EBE3' }}>
                    <div className="help mb-3 fs-6" style={{ color: '#84172C' }}>COLLECTIONS</div>
                    <p className="mb-2">Men</p>
                    <p className="mb-2">Women</p>
                    <p className="mb-2">Kids</p>
                    <p className="mb-2">Collectibles</p>
                    <p className="mb-0">Scuderia Ferrari Selection</p>
                  </div>
                </div>
                <div className="col-md-3 text-md-end">
                  <div className="futer p-5" style={{ color: '#F0EBE3' }}>
                    <div className="help mb-3 fs-6" style={{ color: '#84172C' }}>ABOUT US</div>
                    <p className="mb-2">Corporate</p>
                    <p className="mb-2">Sustainability</p>
                    <p className="mb-2">News</p>
                    <p className="mb-2">Magazine</p>
                    <p className="mb-0">Join us</p>
                  </div>
                </div>
                <div className="copyright d-flex justify-content-center">
                  <p>&copy; 2026 FERRARI. All Rights Reserved.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}