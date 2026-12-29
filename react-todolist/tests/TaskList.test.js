import { render, screen } from '@testing-library/react';
import TaskList from '../src/TaskList';

describe('TaskList', () => {
  test('Отображает список задач', () => {
    const tasks = [
      { id: 1, text: 'Купить молоко' },
      { id: 2, text: 'Позвонить' },
    ];
    render(<TaskList tasks={tasks} onDelete={jest.fn()} />);
    // toBeInTheDocument проверяет наличие первой задачи
    expect(screen.getByText('Купить молоко')).toBeInTheDocument();
    // toBeInTheDocument проверяет наличие второй задачи
    expect(screen.getByText('Позвонить')).toBeInTheDocument();
    // toHaveLength проверяет число элементов списка
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });
});