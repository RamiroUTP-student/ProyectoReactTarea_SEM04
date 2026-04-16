function Projects(){ 
   return(
       <section className="container py-5">
           <h2 className="text-center mb-4">Mis Proyectos</h2>

           <div className="row g-4">
               
               <div className="col-md-6">
                   <div className="card h-100 shadow-sm">
                       <img 
                           src="https://klog.co/hubfs/Blog/SUNAT%202.jpg" 
                           className="card-img-top"
                           alt="SUNAT"
                       />
                       <div className="card-body">
                           <h3 className="card-title">Rediseñar la SUNAT</h3>
                           <p className="card-text">
                               Proyecto enfocado en mejorar la experiencia de usuario.
                           </p>
                       </div>
                   </div>
               </div>

               <div className="col-md-6">
                   <div className="card h-100 shadow-sm">
                       <img 
                           src="https://www.redseguridad.com/wp-content/uploads/sites/2/2020/06/oficinas-logo-microsoft-900x600.jpg" 
                           className="card-img-top"
                           alt="Microsoft"
                       />
                       <div className="card-body">
                           <h3 className="card-title">Colaboración con Microsoft</h3>
                           <p className="card-text">
                               Trabajo en equipo desarrollando soluciones tecnológicas.
                           </p>
                       </div>
                   </div>
               </div>

           </div>
       </section>
   );
}

export default Projects;