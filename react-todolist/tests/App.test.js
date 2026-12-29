import { render, screen, fireEvent, within } from '@testing-library/react';
import App from '../src/App';

describe('App', () => {
  test('Добавляет новую задачу и отображает её в списке', () => {
    render(<App />);
    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: 'Новая задача' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Добавить' }));
    // toBeInTheDocument проверяет появление новой задачи в DOM
    expect(screen.getByText('Новая задача')).toBeInTheDocument();
  });

  test('Удаляет задачу при нажатии кнопки удаления', () => {
    render(<App />);
    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: 'Удаляемая задача' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Добавить' }));
    const item = screen.getByText('Удаляемая задача').closest('li');
    fireEvent.click(within(item).getByRole('button', { name: /Удалить/ }));
    // not.toBeInTheDocument проверяет отсутствие удалённой задачи в DOM
    expect(screen.queryByText('Удаляемая задача')).not.toBeInTheDocument();
  });
});