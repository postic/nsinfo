<?php

namespace Drupal\informatika_document_formatter\Plugin\Field\FieldFormatter;

use Drupal\Core\Field\FieldItemListInterface;
use Drupal\Core\Field\FormatterBase;
use Drupal\Core\Form\FormStateInterface;
use Drupal\file\FileInterface;

/**
 * Displays files as a styled document list.
 *
 * @FieldFormatter(
 *   id = "informatika_document_list",
 *   label = @Translation("Lista dokumenata"),
 *   field_types = {
 *     "file"
 *   }
 * )
 */
class DocumentListFormatter extends FormatterBase {

  /**
   * {@inheritdoc}
   */
  public static function defaultSettings() {
    return [
      'show_size' => TRUE,
      'show_format' => TRUE,
    ] + parent::defaultSettings();
  }

  /**
   * {@inheritdoc}
   */
  public function settingsForm(array $form, FormStateInterface $form_state) {
    $elements = parent::settingsForm($form, $form_state);

    $elements['show_size'] = [
      '#type' => 'checkbox',
      '#title' => $this->t('Прикажи величину документа'),
      '#default_value' => $this->getSetting('show_size'),
    ];

    $elements['show_format'] = [
      '#type' => 'checkbox',
      '#title' => $this->t('Прикажи формат документа'),
      '#default_value' => $this->getSetting('show_format'),
    ];

    return $elements;
  }

  /**
   * {@inheritdoc}
   */
  public function settingsSummary() {
    return [
      $this->getSetting('show_size')
        ? $this->t('Величина документа: приказана')
        : $this->t('Величина документа: сакривена'),
      $this->getSetting('show_format')
        ? $this->t('Формат: приказан')
        : $this->t('Формат: сакривен'),
    ];
  }

  /**
   * Formats file size for display.
   */
  protected function formatFileSize($bytes) {
    $units = ['B', 'KB', 'MB', 'GB', 'TB'];
    $size = (float) $bytes;
    $unit = 0;

    while ($size >= 1024 && $unit < count($units) - 1) {
      $size /= 1024;
      $unit++;
    }

    return number_format($size, $unit === 0 ? 0 : 1, ',', '.') . ' ' . $units[$unit];
  }

  /**
   * {@inheritdoc}
   */
  public function viewElements(FieldItemListInterface $items, $langcode) {
    $elements = [];
    $file_url_generator = \Drupal::service('file_url_generator');

    foreach ($items as $delta => $item) {
      $file = $item->entity;

      if (!$file instanceof FileInterface) {
        continue;
      }

      $filename = $file->getFilename();
      $extension = strtolower(pathinfo($filename, PATHINFO_EXTENSION));

      $icons = [
        'pdf' => 'file-pdf',
        'doc' => 'file-word',
        'docx' => 'file-word',
        'xls' => 'file-excel',
        'xlsx' => 'file-excel',
      ];

      $formats = [
        'pdf' => 'PDF',
        'doc' => 'Word',
        'docx' => 'Word',
        'xls' => 'Excel',
        'xlsx' => 'Excel',
      ];

      $elements[$delta] = [
        '#theme' => 'informatika_document_item',
        '#filename' => $filename,
        '#url' => $file_url_generator->generateAbsoluteString($file->getFileUri()),
        '#icon' => $icons[$extension] ?? 'file-lines',
        '#format' => $formats[$extension] ?? strtoupper($extension),
        '#size' => $this->formatFileSize($file->getSize()),
        '#show_size' => $this->getSetting('show_size'),
        '#show_format' => $this->getSetting('show_format'),
        '#cache' => [
          'tags' => $file->getCacheTags(),
        ],
      ];
    }

    $elements['#prefix'] = '<div class="document-list">';
    $elements['#suffix'] = '</div>';

    return $elements;
  }

}
