class CreateServicoBarbearia < ActiveRecord::Migration[8.1]
  def change
    create_table :servico_barbearia do |t|
      t.timestamps
    end
  end
end
