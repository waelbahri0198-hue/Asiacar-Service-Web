
import React from 'react';
import { Review } from '../types';

const reviews: Review[] = [
  { id: '1', author: 'Giuseppe R.', rating: 5, text: 'Serietà e velocità incredibili. Ho trovato il cambio per la mia Golf in meno di 24 ore.', date: '2 set 2023', service: 'Ricambi' },
  { id: '2', author: 'Maria S.', rating: 5, text: 'Noleggio senza complicazioni. Auto pulita e staff molto cordiale.', date: '15 ago 2023', service: 'Noleggio' },
  { id: '3', author: 'Luca V.', rating: 4, text: 'Demolizione gestita in modo professionale. Mi hanno dato il certificato subito.', date: '10 lug 2023', service: 'Demolizione' },
];

const ReviewSection: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-black uppercase tracking-tighter italic mb-4">La Parola ai <span className="text-yellow-500">Nostri Clienti</span></h2>
            <div className="flex items-center justify-center md:justify-start space-x-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
              </div>
              <span className="text-slate-900 font-black uppercase text-sm">4.9/5 Media Voti</span>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-slate-50 px-6 py-4 rounded-2xl border border-slate-100 text-center">
               <p className="text-2xl font-black text-slate-900 leading-none mb-1">500+</p>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Clienti soddisfatti</p>
            </div>
            <div className="bg-slate-50 px-6 py-4 rounded-2xl border border-slate-100 text-center">
               <p className="text-2xl font-black text-slate-900 leading-none mb-1">15+</p>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Anni di esperienza</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map(review => (
            <div key={review.id} className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 relative group hover:bg-white hover:shadow-2xl transition-all duration-500">
              <div className="text-slate-200 absolute top-8 right-8 group-hover:text-yellow-400/20 transition-colors">
                <svg className="w-12 h-12 fill-current" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.896 14.896 16.017 16 16.017H19C19.552 16.017 20 15.569 20 15.017V10.017C20 9.465 19.552 9.017 19 9.017H15C14.448 9.017 14 8.569 14 8.017V4.017C14 3.465 14.448 3.017 15 3.017H21C21.552 3.017 22 3.465 22 4.017V15.017C22 18.33 19.33 21 16 21H14.017ZM3.017 21L3.017 18C3.017 16.896 3.896 16.017 5 16.017H8C8.552 16.017 9 15.569 9 15.017V10.017C9 9.465 8.552 9.017 8 9.017H4C3.448 9.017 3 8.569 3 8.017V4.017C3 3.465 3.448 3.017 4 3.017H10C10.552 3.017 11 3.465 11 4.017V15.017C11 18.33 8.33 21 5 21H3.017Z" /></svg>
              </div>
              
              <div className="flex text-yellow-400 mb-6">
                {[...Array(review.rating)].map((_, i) => <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3-.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
              </div>
              
              <p className="text-slate-600 font-medium mb-8 leading-relaxed italic">"{review.text}"</p>
              
              <div className="flex items-center">
                <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-white font-black text-xs mr-4">{review.author[0]}</div>
                <div>
                  <h4 className="text-sm font-black uppercase text-slate-900">{review.author}</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{review.service} • {review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
