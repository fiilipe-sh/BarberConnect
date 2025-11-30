class CreateFuncionarioBarbearia < ActiveRecord::Migration[8.1]
  def change
    create_table :funcionario_barbearia do |t|
      t.references :barbearia, null: false, foreign_key: true
      t.string :nome_do_barbeiro
      t.string :foto_do_barbeiro

      t.timestamps
    end
  end
end
