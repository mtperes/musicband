begin;

do $$
declare
  target_band uuid;
begin
  select id into strict target_band
  from public.bands
  where slug = 'sardinhas-nomades';

  insert into public.member_profiles (
    band_id, email, name, birth_date, shirt_size, instrument,
    address, phone, emergency_contact, instagram, food_allergies
  )
  select
    target_band, profile.email, profile.name, profile.birth_date,
    profile.shirt_size, profile.instrument, profile.address,
    profile.phone, profile.emergency_contact, profile.instagram,
    profile.food_allergies
  from (values
    ('ivosouza89@gmail.com', 'Ivo Procéu', date '1989-01-05', 'G', 'Sax alto', 'Policarpo Anjos 20 Cruz Quebrada', '933395381', '+55 21965493010 (whatsapp)', 'Ivoprocéu', 'N'),
    ('mt.peresn@gmail.com', 'Matheus Peres - Matt', date '1992-07-05', 'M', 'Sax Tenor', 'RUa Doutor Manuel Pacheco Nobre n 13 1Dir - Brarreiro 2830-080', '963193693', '924 780 096', '@mtperes', 'N'),
    ('salverafalopes@gmail.com', 'Rafael Lopes', date '1994-01-05', 'G', 'Tromboninho', 'Luis de camões 100 4d', '978763732', 'Deus', 'salverafalopes@gmail.com', ''),
    ('vanefernandes.contacto@gmail.com', 'Vane Fernandes', date '1994-12-27', 'M', 'Xequere', 'Rua general farinha beirão 26', '916040968', '966 184 016 - Daniele', '@vane.fernandes_', 'Mariscossssss'),
    ('echejo16@gmail.com', 'Jose Echenique', date '1979-11-06', 'M', 'Surdo', 'Rua Lopes 118, R/C Esq', '962588192', '933410151', '-', 'não'),
    ('isis.spires@hotmail.com', 'Isis Pires', date '1990-04-17', 'M', 'Sax alto', 'Rua Luís de Camões 100, 1D, Lisboa 1300-360', '917831456', '912095933 - Rodrigo', 'isispires', 'Nao'),
    ('rrfa26@gmail.com', 'Rafael Alves', date '1990-03-26', 'G', 'Caixa', 'Praça João de Azevedo Coutinho 4, 1170-264 Lisboa', '914553171', 'Mariana', 'rrfa', 'Não'),
    ('edoardopasta@gmail.com', 'Edoardo Pasta', date '1989-07-12', 'G', 'Trompete', 'Alto do Varejao 17', '935537158', '/', '/', 'Nope'),
    ('jvvalmorbida@gmail.com', 'JOSE VALMORBIDA', null::date, 'G', 'TROMPETE', '', '914186099', '', '@josevalmorbida', 'none'),
    ('illabranco@hotmail.com', 'Illa Branco', date '1990-01-15', 'M', 'Dança', 'Calçada Poço dos Mouros, 23 RC esq', '919024333', 'Flenin (irmã) - +351 964 259 312', '@illabranco', 'Não'),
    ('victorprata94@icloud.com', 'Victor Prata', date '1994-09-26', 'G', 'Timbau', 'Rua Ricardo Reis 6, 1 DTO', '915654181', '', 'victorprata1', 'Nao'),
    ('dayanesilva.od@gmail.com', 'Dayane Silva', date '1985-02-11', 'M', 'Surdo e xequere', 'Rua Nuno alvares botelho 7- 1dto -Almada', '964028057', '964 889 433 Marisa', '@dayanedecoraeorganiza', 'medicamento. acido acetilsalecílico (Ass/buscopan/ibuprofeno)'),
    ('rebeccafd96@gmail.com', 'Rebecca Dias', date '1996-12-07', 'G', 'Dança', 'Rua Guerra Junqueiro 12 1 direito Odivelas', '960145535', '9.66569687E8', '@beccadias', ''),
    ('taianecmoreira@gmail.com', 'Taiane Moreira', date '1993-04-25', 'M', 'Dança', 'Av. Frei Miguel Contreiras 30, cave direita', '933167001', 'Moacir - +351 932 103 831', 'Taiimoreira', 'Camarão, crustáceos'),
    ('joris@alberdingkthijm.com', 'Joris Alberdingk Thijm', date '1995-03-27', 'M', 'sax alto', 'calçada do Poço dos Mouros 23 R/C Esq.', '920170428', '9.19024333E8', 'joris.ath', 'não'),
    ('rebertdelima@gmail.com', 'Rebert Lima', date '1979-08-23', 'M', 'Sax alto', '', '919054730', '', '@rebertdelima', 'No'),
    ('beatrizncrespo@gmail.com', 'Beatriz Neuenschwander Crespo', date '1995-12-20', 'G', 'Trompete', 'Rua Castelo Branco Saraiva 40', '+351937648877', '+351969635066', '@Beatrizcrespo', 'Não'),
    ('joao.ptv@hotmail.com', 'João Vieira', date '1982-08-04', 'G', 'Sax tenor', 'Campo da Juventude 30, 1 esq. Almada', '913076989', 'Gabriela: 923 188 222', '_vieira_joao', ''),
    ('gtassap@gmail.com', 'Gustavo Pamplona', date '1997-05-19', 'G', 'Timbal', '', '914003048', '', '@guspamplona', 'Não'),
    ('geanne.mc@gmail.com', 'Geanne Costa', date '1991-12-11', 'M', 'Agbê', 'Rua Barão de Sabrosa, 313, cave esquerdo', 'Chamadas e SMS: (+351) 934 478 879 - Whatsapp: (+55 21) 99778-3891', 'Ana Paula (+351) 910 614 779', '@gemourac', 'Lactose'),
    ('micheltasky@gmail.com', 'Michel Tasky', date '1963-06-07', 'G se for grande, senao GG', 'Sax Alto', 'Rua Dom José de Mascarenhas 31 RC-DT', '927641939', '', 'micheltasky', 'Ovo-Lacto-Vegetariano'),
    ('doutel.filipe@hotmail.com', 'Filipe Doutel', date '1985-07-19', 'G', 'Trompete', 'Rua Fobte dos passarinhos 21, 3', '914721320', '9.1683379E8', '', 'Nao'),
    ('danillovieira7@gmail.com', 'Danillo Vieira', date '1990-11-03', 'G', 'Caixa', 'Rua Conselheiro Dias e Sousa n6', '967804318', 'Gisella - +351 967 804 325', '', 'Não'),
    ('brunohc3@gmail.com', 'Bruno Pereira Trindade da Silva', date '1987-06-16', 'G', 'Ganzá', 'Rua São Cristóvão', '916304325', '', '', 'Não'),
    ('dario-spulzo@hotmail.it', 'DARIO SPULZO', date '1995-05-25', 'M', 'Euphonio', 'Rua da veronica 7 , Lisboa', '+393274019171', '+351964312260', 'Dario spulzo', 'Não'),
    ('rodrigo.stella0@gmail.com', 'Rodrigo Stella', date '1987-11-25', 'G', 'Estandarte / Produção', 'Rua Luís de Camões 100, 1D', '+351912095933', 'Isis', 'rodrigostella', ''),
    ('amancio.alice@hotmail.com', 'Alice Amâncio Caetano', date '1993-03-09', 'M', 'Xequerê', '-', '934367216', 'Iris Amâncio - +55 31 99119-5755', '@aliceamancio', '-'),
    ('arielwb@gmail.com', 'ariel flor', date '1989-03-11', 'P', 'caixa', 'rua da rosa 257 ap 2d', '922250461 - what’s +55519854551', '', 'arielwb', 'nope'),
    ('isabeldemenezesvillela@gmail.com', 'Isabel de Menezes Villela', date '1981-09-25', 'P', 'Caixa', 'Travessa Santo Aleixo 3 - 4c', '910961511', '', '@belzinhamv', 'Não'),
    ('cazevegpt@gmail.com', 'Caio Azevedo', null::date, '', 'Surdo', 'Alcântara Lisboa', '963193806', '', '@djcaioazevedo', '')
  ) as profile(
    email, name, birth_date, shirt_size, instrument, address,
    phone, emergency_contact, instagram, food_allergies
  )
  on conflict (band_id, email) do nothing;
end;
$$;

commit;