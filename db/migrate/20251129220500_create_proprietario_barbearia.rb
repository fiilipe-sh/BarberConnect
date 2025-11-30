class CreateProprietarioBarbearia < ActiveRecord::Migration[8.1]
  def change
    create_table :proprietario_barbearia do |t|
      t.string :cpf, limit: 11
      t.string :gmail, limit: 40
      t.string :telefone, limit: 30
      t.string :senha_hash
      t.string :anos_de_experiencia
      t.string :especialidades
      t.string :foto_certificado

      t.timestamps
    end
    add_index :proprietario_barbearia, :cpf, unique: true
    add_index :proprietario_barbearia, :gmail, unique: true
    add_index :proprietario_barbearia, :foto_certificado, unique: true
  end
end
