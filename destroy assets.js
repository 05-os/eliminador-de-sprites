(function(Scratch) {
  'use strict';

  // Verificación de seguridad obligatoria para extensiones unsandboxed [cite: 249]
  if (!Scratch.extensions.unsandboxed) {
    throw new Error('Esta extensión debe ejecutarse SIN SANDBOX');
  }

  const vm = Scratch.vm;

  class EliminarSprite {
    getInfo() {
      return {
        id: 'eliminarsprite',
        name: 'Eliminar Objeto/Sprite',
        color1: '#ff0000', // Rojo alerta
        blocks: [
          {
            opcode: 'eliminarEsteObjeto',
            blockType: Scratch.BlockType.COMMAND,
            text: 'eliminar este objeto (Sprite) para siempre',
            isTerminal: true // Indica que no se pueden poner bloques debajo 
          }
        ]
      };
    }

    eliminarEsteObjeto(args, util) {
      // Obtenemos el objeto (Target) actual [cite: 228]
      const target = util.target;
      
      // Si es el escenario (Stage), no lo borramos porque rompería el proyecto
      if (target.isStage) {
        console.warn("No se puede eliminar el Escenario (Stage).");
        return;
      }

      const targetId = target.id;

      // Usamos setTimeout para que el bloque termine de ejecutarse antes de borrar su propio contenedor.
      // Esto evita que TurboWarp crashee al intentar leer código de un objeto que ya no existe.
      setTimeout(() => {
        try {
          // Método oficial del VM para borrar un Sprite por su ID
          vm.deleteSprite(targetId);
          
          // CRUCIAL: Notificamos que el proyecto ha cambiado. 
          // Esto fuerza a TurboWarp Desktop a actualizar la lista de objetos.
          vm.emitProjectChanged();
          
          console.log(`Objeto ${target.getName()} eliminado.`);
        } catch (e) {
          console.error("Error al eliminar el objeto:", e);
        }
      }, 50);
    }
  }

  Scratch.extensions.register(new EliminarSprite());
})(Scratch);