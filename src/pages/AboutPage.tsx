import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Tentang WorldUniversity</h2>
            <p className="text-xl text-gray-600">Platform informasi negara terpercaya untuk mahasiswa</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-2xl font-bold mb-4 text-blue-600">Visi Kami</h3>
              <p className="text-gray-600 leading-relaxed">
                Menjadi platform informasi geografis dan budaya negara terdepan yang membantu 
                mahasiswa dan peneliti memahami keragaman dunia dengan mudah dan komprehensif.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-2xl font-bold mb-4 text-purple-600">Misi Kami</h3>
              <p className="text-gray-600 leading-relaxed">
                Menyediakan akses mudah terhadap informasi akurat tentang negara-negara di dunia, 
                mendukung pembelajaran dan penelitian, serta mempromosikan pemahaman lintas budaya.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <h3 className="text-2xl font-bold mb-6">Tentang Platform</h3>
            <div className="prose prose-lg max-w-none text-gray-600">
              <p className="mb-4">
                WorldUniversity adalah platform inovatif yang dikembangkan oleh PT World University 
                untuk membantu para mahasiswa, peneliti, dan siapa saja yang ingin mempelajari 
                informasi detail tentang berbagai negara di seluruh dunia.
              </p>
              <p className="mb-4">
                Platform ini memanfaatkan REST Countries API untuk menyediakan data real-time 
                yang akurat dan terpercaya. Dengan antarmuka yang user-friendly dan fitur-fitur 
                canggih, pengguna dapat dengan mudah mencari, memfilter, dan mengeksplorasi 
                informasi geografis, demografis, dan budaya dari 250 negara dan territory.
              </p>
              <p>
                Kami berkomitmen untuk terus mengembangkan platform ini dengan menambahkan 
                fitur-fitur baru yang bermanfaat bagi komunitas akademis dan masyarakat umum.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold mb-8 text-center">Tim Pengembang</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden border-4 border-blue-600">
                  <img src="/avatar.png" className="w-full h-full object-cover" />
                </div>
                <h4 className="font-bold text-lg">Bu Risma</h4>
                <p className="text-gray-600">Chief Technology Officer</p>
                <p className="text-sm text-gray-500 mt-2">Memimpin visi teknologi dan pengembangan platform</p>
              </div>
              <div className="text-center">
                <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden border-4 border-purple-600">
                  <img src="/avatar.png" className="w-full h-full object-cover" />
                </div>
                <h4 className="font-bold text-lg">Tim Frontend</h4>
                <p className="text-gray-600">Frontend Developers</p>
                <p className="text-sm text-gray-500 mt-2">Mengembangkan antarmuka yang intuitif dan responsif</p>
              </div>
              <div className="text-center">
                <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden border-4 border-green-600">
                  <img src="/avatar.png" className="w-full h-full object-cover" />
                </div>
                <h4 className="font-bold text-lg">Tim Backend</h4>
                <p className="text-gray-600">Backend Developers</p>
                <p className="text-sm text-gray-500 mt-2">Memastikan integrasi API yang stabil dan performant</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <h3 className="text-2xl font-bold mb-4">Hubungi Kami</h3>
            <p className="text-gray-600 mb-4">
              Punya saran atau pertanyaan? Kami senang mendengar dari Anda!
            </p>
            <div className="flex justify-center space-x-4">
              <span className="text-blue-600">contact@worlduniversity.com</span>
              <span className="text-gray-400">|</span>
              <span className="text-purple-600">+62 00 1234 5678</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
