import { render, screen, fireEvent } from '@testing-library/react';
import TaskItem from '../src/TaskItem';

const task = { id: 1, text: 'Купить молоко' };

describe('TaskItem', () => {
  test('Отображает текст задачи', () => {
    render(<TaskItem task={task} onDelete={jest.fn()} />);
    // toBeInTheDocument проверяет наличие текста задачи в DOM
    expect(screen.getByText('Купить молоко')).toBeInTheDocument();
  });

  test('Вызывает onDelete при нажатии кнопки удаления', () => {
    const onDelete = jest.fn();
    render(<TaskItem task={task} onDelete={onDelete} />);
    fireEvent.click(screen.getByRole('button', { name: /Удалить/ }));
    // toHaveBeenCalledWith проверяет вызов обработчика с id задачи
    expect(onDelete).toHaveBeenCalledWith(1);
  });
});