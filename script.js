(function () {
      'use strict';

      var root = document.documentElement;
      var WHATSAPP_NUMBER = '5543998307123';

      /* 1. Alternância de Tema (Claro / Escuro) com localStorage */
      var themeToggle = document.getElementById('themeToggle');
      function updateThemeColorMeta(theme) {
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) {
          meta.setAttribute('content', theme === 'dark' ? '#0b1113' : '#00656e');
        }
      }

      if (themeToggle) {
        updateThemeColorMeta(root.getAttribute('data-theme') || 'light');
        themeToggle.addEventListener('click', function () {
          var current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
          var next = current === 'dark' ? 'light' : 'dark';
          root.setAttribute('data-theme', next);
          updateThemeColorMeta(next);
          try {
            localStorage.setItem('luresoft-theme', next);
          } catch (e) {}
        });
      }

      /* 2. Cabeçalho & Botão Voltar ao Topo no Scroll */
      var header = document.getElementById('header');
      var backToTop = document.getElementById('backToTop');
      function onScroll() {
        var y = window.scrollY || document.documentElement.scrollTop;
        if (header) header.classList.toggle('scrolled', y > 24);
        if (backToTop) backToTop.classList.toggle('visible', y > 420);
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      if (backToTop) {
        backToTop.addEventListener('click', function () {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }

      /* 3. Gaveta Mobile Acessível */
      var openMenuBtn = document.getElementById('openMenuBtn');
      var closeMenuBtn = document.getElementById('closeMenuBtn');
      var mobileDrawer = document.getElementById('mobileDrawer');
      var mobileBackdrop = document.getElementById('mobileBackdrop');

      function setDrawer(open) {
        if (!mobileDrawer || !mobileBackdrop || !openMenuBtn) return;
        mobileDrawer.classList.toggle('open', open);
        mobileBackdrop.classList.toggle('open', open);
        mobileDrawer.setAttribute('aria-hidden', String(!open));
        openMenuBtn.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
      }

      if (openMenuBtn) openMenuBtn.addEventListener('click', function () { setDrawer(true); });
      if (closeMenuBtn) closeMenuBtn.addEventListener('click', function () { setDrawer(false); });
      if (mobileBackdrop) mobileBackdrop.addEventListener('click', function () { setDrawer(false); });

      document.querySelectorAll('[data-close-drawer]').forEach(function (el) {
        el.addEventListener('click', function () { setDrawer(false); });
      });

      /* 5. Modais (Detalhes dos Serviços & Login) */
      var servicesData = {
        sites: {
          title: 'Sites Personalizados',
          desc: 'Criamos sites institucionais e landing pages modernas, projetadas para valorizar a imagem da sua empresa e facilitar o contato com novos clientes.',
          items: [
            'Design responsivo adaptado para celular, tablet e desktop',
            'Carregamento rápido e estrutura organizada para mecanismos de busca',
            'Integração direta com WhatsApp e canais de atendimento',
            'Opção de modo claro e escuro conforme a identidade da marca'
          ]
        },
        sistemas: {
          title: 'Sistemas Sob Medida',
          desc: 'Desenvolvemos aplicações web de gestão alinhadas aos processos reais do seu negócio, centralizando informações com segurança e praticidade.',
          items: [
            'Cadastros, controles internos e relatórios organizados em um só lugar',
            'Acesso pelo navegador em diferentes dispositivos',
            'Interface limpa e fácil de aprender para toda a equipe',
            'Evolução modular conforme o crescimento da empresa'
          ]
        },
        planilhas: {
          title: 'Planilhas & Automação',
          desc: 'Estruturamos e automatizamos rotinas em Excel para reduzir trabalho manual repetitivo, minimizar erros e dar agilidade aos seus controles.',
          items: [
            'Planilhas editáveis e organizadas sob medida para sua operação',
            'Fórmulas e automações para agilizar fechamentos e relatórios',
            'Padronização de controles financeiros, estoque ou atendimento',
            'Orientação prática para uso e manutenção no dia a dia'
          ]
        },
        servidores: {
          title: 'Servidores & Infraestrutura',
          desc: 'Montagem e manutenção de servidores, realizando a instalação e configuração de sistemas e componentes para sustentar sua operação.',
          items: [
            'Montagem física e verificação de componentes de servidor',
            'Instalação e configuração de sistemas operacionais e serviços',
            'Manutenção preventiva e corretiva para maior estabilidade',
            'Suporte técnico próximo e direto para sua equipe'
          ]
        }
      };

      function openModal(id) {
        var modal = document.getElementById(id);
        if (!modal) return;
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }

      function closeModal(id) {
        var modal = document.getElementById(id);
        if (!modal) return;
        modal.classList.remove('open');
        document.body.style.overflow = '';
      }

      document.querySelectorAll('[data-service]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var key = btn.getAttribute('data-service');
          var data = servicesData[key];
          if (!data) return;

          document.getElementById('serviceModalTitle').textContent = data.title;
          document.getElementById('serviceModalDesc').textContent = data.desc;

          var listEl = document.getElementById('serviceModalList');
          listEl.innerHTML = '';
          data.items.forEach(function (item) {
            var li = document.createElement('li');
            li.textContent = item;
            listEl.appendChild(li);
          });

          var selectEl = document.getElementById('servico');
          var ctaEl = document.getElementById('serviceModalCta');
          if (ctaEl && selectEl) {
            ctaEl.onclick = function () {
              selectEl.value = data.title;
            };
          }

          openModal('serviceModal');
        });
      });

      document.querySelectorAll('[data-open-login]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          openModal('loginModal');
        });
      });

      document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          closeModal(btn.getAttribute('data-close-modal'));
        });
      });

      document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
        backdrop.addEventListener('click', function (e) {
          if (e.target === backdrop) {
            closeModal(backdrop.id);
          }
        });
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          setDrawer(false);
          closeModal('serviceModal');
          closeModal('loginModal');
        }
      });

      /* 6. Formulário de Contato -> Monta e abre WhatsApp + Copiar Texto */
      var contactForm = document.getElementById('contactForm');
      var formFeedback = document.getElementById('formFeedback');

      function copyTextFallback(text) {
        var temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        try {
          document.execCommand('copy');
        } catch (err) {}
        document.body.removeChild(temp);
      }

      if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', function (e) {
          e.preventDefault();

          var nome = (document.getElementById('nome').value || '').trim();
          var contatoInfo = (document.getElementById('contatoInfo').value || '').trim();
          var servico = (document.getElementById('servico').value || '').trim();
          var mensagem = (document.getElementById('mensagem').value || '').trim();

          if (!nome || !contatoInfo || !mensagem) {
            formFeedback.className = 'form-feedback show error';
            formFeedback.textContent = 'Por favor, preencha os campos obrigatórios: Nome, E-mail ou WhatsApp e Mensagem.';
            return;
          }

          var texto =
            'Olá, equipe Luresoft!\n' +
            'Nome: ' + nome + '\n' +
            'Contato: ' + contatoInfo + '\n' +
            'Serviço de interesse: ' + servico + '\n' +
            'Mensagem: ' + mensagem;

          var waUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(texto);

          formFeedback.className = 'form-feedback show success';
          formFeedback.innerHTML = '';

          var p = document.createElement('p');
          p.textContent = 'Mensagem preparada com sucesso! Abrindo o WhatsApp para concluir o envio.';
          formFeedback.appendChild(p);

          var actions = document.createElement('div');
          actions.className = 'feedback-actions';

          var openLink = document.createElement('a');
          openLink.href = waUrl;
          openLink.target = '_blank';
          openLink.rel = 'noopener noreferrer';
          openLink.className = 'btn btn-primary btn-sm';
          openLink.textContent = 'Abrir WhatsApp';

          var copyBtn = document.createElement('button');
          copyBtn.type = 'button';
          copyBtn.className = 'btn btn-secondary btn-sm';
          copyBtn.textContent = 'Copiar texto';
          copyBtn.addEventListener('click', function () {
            copyTextFallback(texto);
            copyBtn.textContent = 'Texto copiado!';
            setTimeout(function () {
              copyBtn.textContent = 'Copiar texto';
            }, 2200);
          });

          actions.appendChild(openLink);
          actions.appendChild(copyBtn);
          formFeedback.appendChild(actions);

          window.open(waUrl, '_blank', 'noopener,noreferrer');
        });
      }

      /* 7. Animações suaves de entrada com IntersectionObserver */
      var revealEls = document.querySelectorAll('.reveal');
      if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });

        revealEls.forEach(function (el) {
          if (!el.classList.contains('in-view')) {
            observer.observe(el);
          }
        });
      } else {
        revealEls.forEach(function (el) {
          el.classList.add('in-view');
        });
      }
    })();
