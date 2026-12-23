# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,666、ページの関数の一番上の関数 1,621、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22776 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30662 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29693 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24163 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5045 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22520 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25599 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27560 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13399 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34182 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16330 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24815 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21606 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32427 | 193 | tools | 0480-tools-1.js |
| openWhole | 8785 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18924 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31400 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20599 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19690 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16553 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21398 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29293 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11137 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32180 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17116 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25952 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16075 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4519 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15827 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14102 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11300 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1730 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2722 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27794 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1596 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10515 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1737 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2227 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2463 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26122 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7914 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2687 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26250 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29566 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1734 | 47 | 2 | keepLine, releaseKept |
| histSel | 1712 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1739 | 7 | 2 | liveCell, liveCellOff |
| page | 2021 | 7 | 2 | setPage, settingsChanged |
| sugData | 12220 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1714 | 5 | 2 | memAdd, memOp |
| backupTip | 36294 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1712 | 4 | 2 | closeNews, showNews |
| fromBand | 1740 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5009 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5009 | 3 | 2 | commit, commitWork |
| skinTip | 36359 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1712 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1739 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1810 | 2 | 2 | autoFold, foldKeys |
| refitT | 778 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 859 | 1 | 2 | openSettings, saveSettings |
| livePending | 1738 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5009 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11677 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12220 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35003 | 1 | 2 | clearHistImport, importHistory |
| S | 827 | 81 | 1 | openSettings |
| NF | 898 | 44 | 1 | applyNumFmt |
| commaMode | 898 | 34 | 1 | applyNumFmt |
| engineReady | 3296 | 11 | 1 | startEngine |
| ansNos | 1613 | 9 | 1 | setAnsNos |
| PRO | 1160 | 6 | 1 | proChanged |
| keysFolded | 2271 | 6 | 1 | foldKeys |
| dualKeys | 2227 | 5 | 1 | applyDualKeys |
| histTouching | 1753 | 4 | 1 | histTouchEnd |
| rpnKeys | 2180 | 4 | 1 | buildKeypad |
| digitsSeen | 26998 | 4 | 1 | digitsMark |
| histReveal | 1743 | 3 | 1 | revealHistLine |
| pinch | 1870 | 3 | 1 | bindPinch |
| engineName | 34516 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1738 | 2 | 1 | showPreview |
| progEl | 2399 | 2 | 1 | progBand |
| previewTimer | 3296 | 2 | 1 | exprChanged |
| busyTimer | 5009 | 2 | 1 | commitWork |
| flashTimer | 5328 | 2 | 1 | flashRecorded |
| heldTimer | 379 | 1 | 1 | heldNote |
| fitScales | 778 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 333 | 1 | — | 0020-helpers.js |
| trf | 336 | 1 | — | 0020-helpers.js |
| debounce | 341 | 1 | — | 0020-helpers.js |
| vibrate | 342 | 1 | — | 0020-helpers.js |
| own | 346 | 1 | — | 0020-helpers.js |
| toast | 351 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 380 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 385 | 4 | — | 0020-helpers.js |
| copyText | 391 | 4 | — | 0020-helpers.js |
| openUrl | 395 | 4 | — | 0020-helpers.js |
| manualLang | 409 | 1 | — | 0020-helpers.js |
| manualUrl | 410 | 1 | — | 0020-helpers.js |
| manualPdf | 411 | 1 | — | 0020-helpers.js |
| loadManual | 412 | 11 | — | 0020-helpers.js |
| openManualWeb | 424 | 4 | — | 0020-helpers.js |
| openManual | 429 | 13 | — | 0020-helpers.js |
| renderManual | 442 | 32 | — | 0020-helpers.js |
| manualGo | 474 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 574 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 756 | 1 | — | 0040-settings.js |
| clampText | 757 | 1 | — | 0040-settings.js |
| textFactor | 758 | 1 | — | 0040-settings.js |
| textScale | 759 | 1 | — | 0040-settings.js |
| histScale | 760 | 1 | — | 0040-settings.js |
| wrapMode | 768 | 1 | — | 0040-settings.js |
| wrapChars | 769 | 1 | — | 0040-settings.js |
| applyWrap | 770 | 5 | — | 0040-settings.js |
| applyTextSize | 779 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 795 | 5 | refitT | 0040-settings.js |
| setTextFactor | 802 | 8 | — | 0040-settings.js |
| saveSettings | 860 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 880 | 4 | — | 0050-number-format.js |
| localeFormat | 887 | 11 | — | 0050-number-format.js |
| groupLike | 905 | 14 | — | 0050-number-format.js |
| applyNumFmt | 920 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 952 | 14 | — | 0050-number-format.js |
| isDigit | 966 | 1 | — | 0050-number-format.js |
| ungroupDots | 972 | 5 | — | 0050-number-format.js |
| toInternal | 977 | 11 | — | 0050-number-format.js |
| basedPoint | 989 | 1 | — | 0050-number-format.js |
| toDisplay | 994 | 1 | — | 0050-number-format.js |
| answerDisplay | 996 | 1 | — | 0050-number-format.js |
| withSigns | 997 | 9 | — | 0050-number-format.js |
| mathSource | 1023 | 13 | — | 0050-number-format.js |
| commaMath | 1037 | 17 | — | 0050-number-format.js |
| decSign | 1055 | 1 | — | 0050-number-format.js |
| digitSpaces | 1067 | 23 | — | 0050-number-format.js |
| groupedRun | 1093 | 11 | — | 0050-number-format.js |
| barsProblem | 1107 | 5 | — | 0050-number-format.js |
| formatProblem | 1113 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1161 | 8 | — | 0060-pro.js |
| proOffered | 1169 | 1 | — | 0060-pro.js |
| hasPro | 1170 | 1 | — | 0060-pro.js |
| proGate | 1241 | 6 | — | 0060-pro.js |
| maxPrecision | 1247 | 1 | — | 0060-pro.js |
| try3dLeft | 1257 | 4 | — | 0060-pro.js |
| can3d | 1261 | 1 | — | 0060-pro.js |
| may3d | 1263 | 1 | — | 0060-pro.js |
| open3dOk | 1265 | 6 | — | 0060-pro.js |
| startTry3d | 1271 | 6 | — | 0060-pro.js |
| endTry3d | 1278 | 7 | — | 0060-pro.js |
| showTry3d | 1285 | 1 | — | 0060-pro.js |
| trycadLeft | 1290 | 1 | — | 0060-pro.js |
| trycadMark | 1294 | 1 | — | 0060-pro.js |
| trycadWasOn | 1295 | 1 | — | 0060-pro.js |
| cadOk | 1296 | 12 | — | 0060-pro.js |
| endTrycad | 1308 | 6 | — | 0060-pro.js |
| left3d | 1316 | 6 | — | 0060-pro.js |
| reviewApi | 1346 | 4 | — | 0060-pro.js |
| reviewRec | 1350 | 1 | — | 0060-pro.js |
| installTime | 1358 | 6 | — | 0060-pro.js |
| reviewWhy | 1365 | 22 | — | 0060-pro.js |
| reviewMoment | 1388 | 6 | — | 0060-pro.js |
| askReview | 1394 | 6 | — | 0060-pro.js |
| reviewNote | 1400 | 1 | — | 0060-pro.js |
| noteUse | 1406 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1411 | 9 | — | 0060-pro.js |
| reviewDone | 1421 | 7 | — | 0060-pro.js |
| decimalsOnly | 1435 | 1 | — | 0060-pro.js |
| optsFor | 1436 | 4 | — | 0060-pro.js |
| addNotes | 1443 | 4 | — | 0060-pro.js |
| exactBeside | 1450 | 4 | — | 0060-pro.js |
| plainerForms | 1454 | 17 | — | 0060-pro.js |
| engineOpts | 1471 | 7 | — | 0060-pro.js |
| timeLimit | 1501 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1519 | 14 | — | 0070-history.js |
| histLineCheck | 1561 | 16 | — | 0070-history.js |
| validAnsNo | 1577 | 1 | — | 0070-history.js |
| histNoOf | 1595 | 1 | — | 0070-history.js |
| numberLines | 1598 | 6 | histNo | 0070-history.js |
| ansSkip | 1612 | 1 | — | 0070-history.js |
| setAnsNos | 1621 | 4 | ansNos | 0070-history.js |
| ansOf | 1627 | 13 | — | 0070-history.js |
| ansFollowHistory | 1642 | 13 | — | 0070-history.js |
| ansNowIndex | 1656 | 6 | — | 0070-history.js |
| ansNowAt | 1663 | 6 | — | 0070-history.js |
| toAsk | 1684 | 1 | — | 0070-history.js |
| askUses | 1685 | 16 | — | 0070-history.js |
| saveHistoryNow | 1702 | 1 | — | 0070-history.js |
| trimHistory | 1705 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1764 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1770 | 1 | — | 0080-elements-1.js |
| histUser | 1771 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1772 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1798 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1813 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1824 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1846 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1852 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1871 | 1 | — | 0080-elements-1.js |
| pinchApply | 1874 | 9 | — | 0080-elements-1.js |
| freezeLong | 1887 | 9 | — | 0080-elements-1.js |
| thawLong | 1896 | 1 | — | 0080-elements-1.js |
| bindPinch | 1897 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2007 | 1 | — | 0080-elements-1.js |
| makeKey | 2046 | 44 | — | 0080-elements-1.js |
| bindPress | 2093 | 26 | — | 0080-elements-1.js |
| openVarPop | 2122 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2136 | 1 | — | 0080-elements-1.js |
| symPage | 2140 | 23 | — | 0080-elements-1.js |
| symFields | 2164 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2181 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2229 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2252 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2253 | 12 | — | 0080-elements-1.js |
| foldKeys | 2272 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2288 | 35 | — | 0080-elements-1.js |
| setPage | 2323 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2336 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2349 | 9 | — | 0080-elements-1.js |
| progOn | 2369 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2370 | 4 | — | 0080-elements-1.js |
| progType | 2375 | 7 | — | 0080-elements-1.js |
| progInt | 2383 | 5 | — | 0080-elements-1.js |
| progParts | 2388 | 11 | — | 0080-elements-1.js |
| progBand | 2400 | 10 | progEl | 0080-elements-1.js |
| progSave | 2410 | 1 | — | 0080-elements-1.js |
| rpnClean | 2426 | 10 | — | 0080-elements-1.js |
| rpnItem | 2437 | 8 | — | 0080-elements-1.js |
| rpnLine | 2446 | 1 | — | 0080-elements-1.js |
| rpnFill | 2448 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2455 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2462 | 1 | — | 0080-elements-1.js |
| rpnSave | 2464 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2465 | 1 | — | 0080-elements-1.js |
| rpnKey | 2469 | 7 | — | 0080-elements-1.js |
| rpnArg | 2479 | 14 | — | 0080-elements-1.js |
| rpnWork | 2496 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2506 | 1 | — | 0080-elements-1.js |
| rpnTake | 2507 | 15 | — | 0080-elements-1.js |
| rpnOp | 2522 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2547 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2558 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2569 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2575 | 7 | — | 0080-elements-1.js |
| rpnShown | 2586 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2599 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2630 | 6 | — | 0080-elements-1.js |
| progRefresh | 2637 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2642 | 37 | — | 0080-elements-1.js |
| offerUndo | 2688 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2693 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2711 | 8 | — | 0080-elements-1.js |
| tgt | 2723 | 1 | — | 0080-elements-1.js |
| targetChanged | 2724 | 1 | — | 0080-elements-1.js |
| boxSelected | 2726 | 1 | — | 0080-elements-1.js |
| insert | 2727 | 32 | — | 0080-elements-1.js |
| naturalKey | 2764 | 17 | — | 0080-elements-1.js |
| naturalMove | 2783 | 11 | — | 0080-elements-1.js |
| mlOn | 2801 | 1 | — | 0080-elements-1.js |
| mlSetup | 2812 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2841 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2843 | 1 | — | 0080-elements-1.js |
| mlFromField | 2846 | 12 | — | 0080-elements-1.js |
| mlChanged | 2859 | 12 | — | 0080-elements-1.js |
| mlWords | 2872 | 5 | — | 0080-elements-1.js |
| mlTeX | 2882 | 15 | — | 0080-elements-1.js |
| mlInsert | 2898 | 11 | — | 0080-elements-1.js |
| mlAction | 2910 | 9 | — | 0080-elements-1.js |
| action | 2919 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3009 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3127 | 14 | — | 0080-elements-1.js |
| autosize | 3141 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3163 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3170 | 15 | — | 0080-elements-1.js |
| revealX | 3185 | 15 | — | 0080-elements-1.js |
| focusExpr | 3200 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3218 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3251 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3269 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3280 | 6 | — | 0090-elements-2.js |
| normalizeField | 3286 | 7 | — | 0090-elements-2.js |
| noteField | 3303 | 9 | — | 0090-elements-2.js |
| stepField | 3312 | 13 | — | 0090-elements-2.js |
| syncTyping | 3327 | 1 | — | 0090-elements-2.js |
| exprChanged | 3328 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3349 | 1 | — | 0090-elements-2.js |
| asRead | 3350 | 1 | — | 0090-elements-2.js |
| treeProblem | 3352 | 16 | — | 0090-elements-2.js |
| isOpen | 3369 | 1 | — | 0090-elements-2.js |
| updateMathView | 3373 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3403 | 8 | — | 0090-elements-2.js |
| mathMarks | 3414 | 9 | — | 0090-elements-2.js |
| naturalSource | 3426 | 8 | — | 0090-elements-2.js |
| revealAt | 3434 | 10 | — | 0090-elements-2.js |
| revealIn | 3445 | 5 | — | 0090-elements-2.js |
| inputNotes | 3482 | 74 | — | 0090-elements-2.js |
| withNotes | 3558 | 10 | — | 0090-elements-2.js |
| previewFor | 3570 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3595 | 9 | — | 0090-elements-2.js |
| previewRefs | 3607 | 9 | — | 0090-elements-2.js |
| runPreview | 3616 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3653 | 16 | — | 0090-elements-2.js |
| shownText | 3670 | 6 | — | 0090-elements-2.js |
| displayResult | 3676 | 6 | — | 0090-elements-2.js |
| copyResultText | 3684 | 5 | — | 0090-elements-2.js |
| latexOf | 3692 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3726 | 20 | — | 0090-elements-2.js |
| ungroupText | 3748 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3754 | 4 | — | 0090-elements-2.js |
| resultText | 3758 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3769 | 40 | — | 0090-elements-2.js |
| supText | 3822 | 1 | — | 0090-elements-2.js |
| topApprox | 3824 | 13 | — | 0090-elements-2.js |
| resultLines | 3838 | 7 | — | 0090-elements-2.js |
| hasUnits | 3846 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3852 | 7 | — | 0090-elements-2.js |
| numberNodes | 3862 | 41 | — | 0090-elements-2.js |
| plainInto | 3904 | 14 | — | 0090-elements-2.js |
| groupText | 3924 | 14 | — | 0090-elements-2.js |
| mathWords | 3942 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4006 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4037 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4074 | 7 | — | 0090-elements-2.js |
| showResult | 4081 | 20 | — | 0090-elements-2.js |
| showReply | 4101 | 1 | — | 0090-elements-2.js |
| fitLines | 4104 | 33 | — | 0090-elements-2.js |
| isMathWord | 4140 | 1 | — | 0090-elements-2.js |
| mathResult | 4143 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4283 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4284 | 6 | — | 0090-elements-2.js |
| localMessage | 4290 | 13 | — | 0090-elements-2.js |
| sayable | 4311 | 1 | — | 0090-elements-2.js |
| POLE | 4312 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4313 | 1 | — | 0090-elements-2.js |
| typedCall | 4315 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4319 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4330 | 1 | — | 0100-giac-1.js |
| casKind | 4334 | 4 | — | 0100-giac-1.js |
| lateReply | 4338 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4340 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4351 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4352 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4362 | 7 | — | 0100-giac-1.js |
| casHint | 4370 | 13 | — | 0100-giac-1.js |
| casLoad | 4386 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4390 | 9 | — | 0100-giac-1.js |
| casFailText | 4401 | 1 | — | 0100-giac-1.js |
| casPlain | 4408 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4409 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4414 | 6 | — | 0100-giac-1.js |
| casChecks | 4423 | 1 | — | 0100-giac-1.js |
| casSame | 4424 | 1 | — | 0100-giac-1.js |
| casClose | 4424 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4425 | 1 | — | 0100-giac-1.js |
| casCheck | 4425 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4432 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4462 | 21 | — | 0100-giac-1.js |
| casAngled | 4488 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4494 | 12 | — | 0100-giac-1.js |
| casSigned | 4509 | 9 | — | 0100-giac-1.js |
| casTry | 4519 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4665 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4688 | 64 | — | 0100-giac-1.js |
| whyNone | 4753 | 6 | — | 0100-giac-1.js |
| topArgs | 4760 | 10 | — | 0100-giac-1.js |
| orderNote | 4772 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4775 | 1 | — | 0100-giac-1.js |
| engineForm | 4776 | 1 | — | 0100-giac-1.js |
| exactAgain | 4787 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4798 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4836 | 15 | — | 0100-giac-1.js |
| quantityName | 4851 | 1 | — | 0100-giac-1.js |
| dimText | 4853 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4865 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4870 | 25 | — | 0100-giac-1.js |
| showPreview | 4903 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4915 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4916 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4917 | 36 | — | 0100-giac-1.js |
| inchHint | 4956 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4967 | 1 | — | 0100-giac-1.js |
| symbolNote | 4970 | 20 | — | 0100-giac-1.js |
| inchNote | 4990 | 11 | — | 0100-giac-1.js |
| cutMessage | 5002 | 6 | — | 0100-giac-1.js |
| commit | 5026 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5042 | 3 | — | 0100-giac-1.js |
| commitWork | 5045 | 262 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5322 | 1 | — | 0100-giac-1.js |
| keptStale | 5323 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5325 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5329 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5336 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5382 | 19 | — | 0100-giac-1.js |
| releaseKept | 5403 | 31 | kept | 0100-giac-1.js |
| keptCut | 5440 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5491 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5515 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5525 | 16 | — | 0100-giac-1.js |
| definitionMade | 5541 | 24 | — | 0100-giac-1.js |
| setInput | 5565 | 11 | — | 0100-giac-1.js |
| hasAns | 5582 | 1 | — | 0110-giac-2.js |
| ansResolved | 5583 | 14 | — | 0110-giac-2.js |
| ansAgain | 5602 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5626 | 7 | — | 0110-giac-2.js |
| announce | 5658 | 7 | — | 0110-giac-2.js |
| formBoxes | 5691 | 1 | — | 0110-giac-2.js |
| cfRow | 5693 | 1 | — | 0110-giac-2.js |
| cfCol | 5694 | 1 | — | 0110-giac-2.js |
| cfOp | 5695 | 1 | — | 0110-giac-2.js |
| cfBig | 5696 | 1 | — | 0110-giac-2.js |
| cfT | 5697 | 1 | — | 0110-giac-2.js |
| cfLbl | 5698 | 1 | — | 0110-giac-2.js |
| textWidth | 5798 | 1 | — | 0110-giac-2.js |
| cfTeX | 5800 | 1 | — | 0110-giac-2.js |
| renderTeX | 5801 | 4 | — | 0110-giac-2.js |
| scanBox | 5809 | 11 | — | 0110-giac-2.js |
| boxText | 5821 | 5 | — | 0110-giac-2.js |
| isName | 5826 | 1 | — | 0110-giac-2.js |
| asUnknown | 5829 | 5 | — | 0110-giac-2.js |
| formUnknown | 5837 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5839 | 9 | — | 0110-giac-2.js |
| formVar | 5849 | 5 | — | 0110-giac-2.js |
| formValue | 5854 | 10 | — | 0110-giac-2.js |
| eqNames | 5865 | 4 | — | 0110-giac-2.js |
| countEq | 5869 | 1 | — | 0110-giac-2.js |
| formProblems | 5871 | 36 | — | 0110-giac-2.js |
| formMissing | 5908 | 9 | — | 0110-giac-2.js |
| openForm | 5918 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6041 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6103 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6127 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6177 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6181 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6216 | 7 | — | 0110-giac-2.js |
| showCellPos | 6223 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6228 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6256 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6266 | 1 | — | 0110-giac-2.js |
| buildEquations | 6267 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6301 | 2 | — | 0110-giac-2.js |
| removeEquation | 6303 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6314 | 6 | — | 0110-giac-2.js |
| eqSide | 6321 | 5 | — | 0110-giac-2.js |
| solveExpr | 6326 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6340 | 4 | — | 0110-giac-2.js |
| closeForm | 6344 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6356 | 4 | — | 0110-giac-2.js |
| focusBox | 6363 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6372 | 11 | — | 0110-giac-2.js |
| formEnter | 6386 | 17 | — | 0110-giac-2.js |
| formChanged | 6403 | 68 | — | 0110-giac-2.js |
| revealResult | 6475 | 14 | — | 0110-giac-2.js |
| formInsert | 6490 | 17 | — | 0110-giac-2.js |
| formCalculate | 6507 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6540 | 8 | — | 0110-giac-2.js |
| formRestore | 6548 | 8 | — | 0110-giac-2.js |
| formRemember | 6557 | 19 | — | 0110-giac-2.js |
| keepDraft | 6579 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6584 | 5 | — | 0110-giac-2.js |
| formStep | 6590 | 14 | — | 0110-giac-2.js |
| formClear | 6604 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6615 | 23 | — | 0110-giac-2.js |
| matrixCells | 6639 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6649 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6662 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6679 | 11 | — | 0110-giac-2.js |
| pasteValue | 6692 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6700 | 10 | — | 0110-giac-2.js |
| pastedValues | 6711 | 12 | — | 0110-giac-2.js |
| pasteText | 6725 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6731 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6798 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6807 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6836 | 27 | — | 0110-giac-2.js |
| parseBlock | 6863 | 17 | — | 0110-giac-2.js |
| formPaste | 6880 | 42 | — | 0110-giac-2.js |
| splitTop | 6924 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6935 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6978 | 9 | — | 0110-giac-2.js |
| hasX | 6993 | 1 | — | 0110-giac-2.js |
| r6 | 6994 | 1 | — | 0110-giac-2.js |
| eqVars | 6995 | 4 | — | 0110-giac-2.js |
| formGraphable | 6999 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7019 | 12 | — | 0110-giac-2.js |
| around | 7031 | 1 | — | 0110-giac-2.js |
| pairText | 7032 | 1 | — | 0110-giac-2.js |
| formGraph | 7033 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7117 | 11 | — | 0120-giac-3.js |
| plotSystem | 7129 | 15 | — | 0120-giac-3.js |
| matrixRows | 7155 | 15 | — | 0120-giac-3.js |
| graphRoute | 7170 | 39 | — | 0120-giac-3.js |
| graphOf | 7209 | 23 | — | 0120-giac-3.js |
| graphLabel | 7233 | 2 | — | 0120-giac-3.js |
| plottable | 7240 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7249 | 1 | — | 0120-giac-3.js |
| beforeClose | 7251 | 4 | — | 0120-giac-3.js |
| selectBox | 7257 | 17 | — | 0120-giac-3.js |
| firstPart | 7276 | 1 | — | 0120-giac-3.js |
| referenceParts | 7290 | 1 | — | 0120-giac-3.js |
| referenceText | 7291 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7292 | 1 | — | 0120-giac-3.js |
| lineRefs | 7294 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7295 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7322 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7329 | 22 | — | 0120-giac-3.js |
| putAns | 7354 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7365 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7367 | 1 | — | 0120-giac-3.js |
| rowValue | 7398 | 8 | — | 0120-giac-3.js |
| insertText | 7409 | 1 | — | 0120-giac-3.js |
| wrapValue | 7410 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7413 | 7 | — | 0120-giac-3.js |
| roundHowText | 7421 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7427 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7433 | 1 | — | 0120-giac-3.js |
| sureZeros | 7438 | 5 | — | 0120-giac-3.js |
| farFrom | 7444 | 8 | — | 0120-giac-3.js |
| halfUlp | 7453 | 1 | — | 0120-giac-3.js |
| keptValue | 7461 | 7 | — | 0120-giac-3.js |
| applyUnc | 7470 | 1 | — | 0120-giac-3.js |
| settlePM | 7475 | 1 | — | 0120-giac-3.js |
| settleUnc | 7480 | 22 | — | 0120-giac-3.js |
| pmRight | 7519 | 1 | — | 0120-giac-3.js |
| lossKind | 7520 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7535 | 1 | — | 0120-giac-3.js |
| lossFound | 7538 | 18 | — | 0120-giac-3.js |
| settleLoss | 7558 | 34 | — | 0120-giac-3.js |
| lossPreview | 7594 | 6 | — | 0120-giac-3.js |
| decParts | 7602 | 1 | — | 0120-giac-3.js |
| sigDigits | 7604 | 1 | — | 0120-giac-3.js |
| roundSig | 7606 | 1 | — | 0120-giac-3.js |
| decAgree | 7608 | 1 | — | 0120-giac-3.js |
| curPrecision | 7610 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7614 | 1 | — | 0120-giac-3.js |
| ansBack | 7630 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7648 | 1 | — | 0120-giac-3.js |
| bigGet | 7654 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7657 | 1 | — | 0120-giac-3.js |
| bigTried | 7658 | 1 | — | 0120-giac-3.js |
| hpGet | 7659 | 1 | — | 0120-giac-3.js |
| selUnc | 7663 | 5 | — | 0120-giac-3.js |
| lineUsable | 7669 | 1 | — | 0120-giac-3.js |
| refApprox | 7671 | 7 | — | 0120-giac-3.js |
| refineRefs | 7682 | 36 | — | 0120-giac-3.js |
| askExact | 7724 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7732 | 10 | — | 0120-giac-3.js |
| knowSure | 7744 | 26 | — | 0120-giac-3.js |
| sureRefs | 7771 | 1 | — | 0120-giac-3.js |
| lineAgain | 7777 | 1 | — | 0120-giac-3.js |
| ungrouped | 7778 | 1 | — | 0120-giac-3.js |
| bigExact | 7779 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7820 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7832 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7838 | 4 | — | 0120-giac-3.js |
| insertResult | 7843 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7881 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7890 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7892 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7898 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7899 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7907 | 1 | — | 0120-giac-3.js |
| renderHistory | 7915 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7954 | 4 | — | 0120-giac-3.js |
| drawOlder | 7958 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7973 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7977 | 12 | — | 0120-giac-3.js |
| historyItem | 7990 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8053 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8079 | 16 | — | 0120-giac-3.js |
| oneItems | 8101 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8102 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8103 | 11 | — | 0120-giac-3.js |
| oneLines | 8114 | 14 | — | 0120-giac-3.js |
| edgeFade | 8130 | 6 | — | 0120-giac-3.js |
| fadeSel | 8140 | 1 | — | 0120-giac-3.js |
| fadesIn | 8141 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8154 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8163 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8189 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8240 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8241 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8249 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8283 | 93 | — | 0120-giac-3.js |
| functionOfX | 8379 | 8 | — | 0120-giac-3.js |
| outerParens | 8388 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8407 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8466 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8476 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8486 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8499 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8503 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8515 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8517 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8530 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8533 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8553 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8559 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8560 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8567 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8597 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8598 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8602 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8620 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8738 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8785 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8971 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9033 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9065 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9086 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10200 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10214 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10217 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10223 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10224 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10241 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10245 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10246 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10258 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10268 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10330 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10370 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10499 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10541 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10548 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10549 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10561 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10562 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10563 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10564 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10570 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10596 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10604 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10670 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10712 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10721 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10730 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10739 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10749 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10763 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10779 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10784 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10796 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10797 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10799 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10802 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10808 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10821 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10822 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10824 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10831 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10849 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10860 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10865 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10879 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10895 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10909 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10910 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10959 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10961 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11005 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11023 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11031 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11052 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11053 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11066 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11082 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11116 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11132 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11137 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11292 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11301 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11319 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11328 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11349 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11355 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11376 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11382 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11392 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11407 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11439 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11444 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11483 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11512 | 17 | — | 0150-a-line-of-the.js |
| panel | 11531 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11576 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11649 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11657 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11678 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11683 | 14 | — | 0160-examples.js |
| runStarter | 11697 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11707 | 1 | — | 0160-examples.js |
| useExample | 11849 | 5 | — | 0160-examples.js |
| openExamples | 11854 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11888 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11923 | 7 | — | 0170-catalogs.js |
| catName | 11967 | 1 | — | 0170-catalogs.js |
| openCatalog | 12086 | 73 | — | 0170-catalogs.js |
| catalogRow | 12159 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12193 | 11 | — | 0170-catalogs.js |
| useItem | 12204 | 5 | — | 0170-catalogs.js |
| unitText | 12246 | 5 | — | 0170-catalogs.js |
| loadSugData | 12251 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12258 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12286 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12302 | 15 | — | 0170-catalogs.js |
| unitsIn | 12319 | 14 | — | 0170-catalogs.js |
| unitNote | 12333 | 1 | — | 0170-catalogs.js |
| conversionChips | 12368 | 13 | — | 0170-catalogs.js |
| nameChips | 12383 | 40 | — | 0170-catalogs.js |
| unitCategory | 12424 | 4 | — | 0170-catalogs.js |
| showSuggest | 12428 | 11 | — | 0170-catalogs.js |
| applySuggest | 12440 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12461 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12503 | 62 | — | 0170-catalogs.js |
| argContext | 12570 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12588 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12624 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12652 | 1 | — | 0180-plot.js |
| topParts | 12654 | 12 | — | 0180-plot.js |
| topEquals | 12667 | 9 | — | 0180-plot.js |
| polarText | 12677 | 1 | — | 0180-plot.js |
| lineItems | 12679 | 28 | — | 0180-plot.js |
| equal2dKey | 12711 | 1 | — | 0180-plot.js |
| equal2dFor | 12712 | 9 | — | 0180-plot.js |
| plotItems | 12721 | 7 | — | 0180-plot.js |
| itemDefines | 12731 | 1 | — | 0180-plot.js |
| boxKind | 12746 | 1 | — | 0180-plot.js |
| tRange | 12748 | 1 | — | 0180-plot.js |
| sampleCurve | 12750 | 27 | — | 0180-plot.js |
| marchCells | 12779 | 48 | — | 0180-plot.js |
| gridAxis | 12827 | 1 | — | 0180-plot.js |
| computeImplicit | 12829 | 50 | — | 0180-plot.js |
| implicitWindow | 12880 | 8 | — | 0180-plot.js |
| shownExpr | 12891 | 1 | — | 0180-plot.js |
| setItems | 12892 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12932 | 1 | — | 0190-sliders.js |
| sliderLetters | 12934 | 10 | — | 0190-sliders.js |
| withSliders | 12945 | 8 | — | 0190-sliders.js |
| sliderOf | 12956 | 9 | — | 0190-sliders.js |
| sliderSet | 12965 | 5 | — | 0190-sliders.js |
| sliderValues | 12970 | 5 | — | 0190-sliders.js |
| sliderShown | 12975 | 1 | — | 0190-sliders.js |
| sliderBox | 12978 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13106 | 22 | — | 0190-sliders.js |
| sliderGif | 13130 | 39 | — | 0190-sliders.js |
| frameWithBand | 13170 | 12 | — | 0190-sliders.js |
| closedCurve | 13184 | 6 | — | 0190-sliders.js |
| selfCrossings | 13196 | 35 | — | 0190-sliders.js |
| crossesItself | 13231 | 38 | — | 0190-sliders.js |
| overlapShare | 13272 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13308 | 1 | — | 0190-sliders.js |
| curveValue | 13309 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13325 | 23 | — | 0190-sliders.js |
| computeCurves | 13348 | 12 | — | 0190-sliders.js |
| curvesBox | 13361 | 8 | — | 0190-sliders.js |
| drawCurves | 13369 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13389 | 10 | — | 0190-sliders.js |
| openPlot | 13399 | 207 | — | 0190-sliders.js |
| openPlotWith | 13614 | 30 | — | 0190-sliders.js |
| askEngine | 13649 | 4 | — | 0190-sliders.js |
| askNumber | 13658 | 4 | — | 0190-sliders.js |
| askText | 13664 | 1 | — | 0190-sliders.js |
| withoutC | 13668 | 8 | — | 0190-sliders.js |
| applyPending | 13677 | 45 | — | 0190-sliders.js |
| compute | 13722 | 98 | — | 0190-sliders.js |
| autoView | 13820 | 50 | — | 0190-sliders.js |
| ctlRoom | 13871 | 4 | — | 0190-sliders.js |
| withoutRoom | 13876 | 5 | — | 0190-sliders.js |
| gifRoom | 13882 | 5 | — | 0190-sliders.js |
| niceStep | 13887 | 6 | — | 0190-sliders.js |
| engineNum | 13895 | 3 | — | 0190-sliders.js |
| fmt | 13899 | 7 | — | 0190-sliders.js |
| gridValues | 13908 | 8 | — | 0190-sliders.js |
| viewOk | 13917 | 4 | — | 0190-sliders.js |
| draw | 13921 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14032 | 27 | — | 0190-sliders.js |
| shortValue | 14061 | 10 | — | 0190-sliders.js |
| zoom | 14071 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14102 | 134 | — | 0190-sliders.js |
| showPoint | 14236 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14262 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14310 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14311 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14316 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14332 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14336 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14337 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14352 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14381 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14391 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14412 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14464 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14468 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14469 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14471 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14475 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14486 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14497 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14507 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14533 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14549 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14570 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14577 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14584 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14603 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14621 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14623 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14636 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14663 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14665 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14670 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14683 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14691 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14693 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14713 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14736 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14742 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14749 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14768 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14799 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14811 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14824 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14826 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14831 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14837 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14838 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14840 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14841 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14848 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14859 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14887 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14955 | 62 | — | 0230-area.js |
| syncAreaBox | 15018 | 8 | — | 0230-area.js |
| setAreaOpen | 15028 | 11 | — | 0230-area.js |
| revToggled | 15041 | 11 | — | 0230-area.js |
| revFailed | 15060 | 6 | — | 0230-area.js |
| revLit | 15066 | 1 | — | 0230-area.js |
| revTo3d | 15067 | 25 | — | 0230-area.js |
| revHint | 15094 | 13 | — | 0230-area.js |
| revReady | 15109 | 7 | — | 0230-area.js |
| buildShapes | 15120 | 27 | — | 0230-area.js |
| buildShapes2d | 15147 | 1 | — | 0230-area.js |
| drawShape2d | 15150 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15162 | 23 | — | 0230-area.js |
| areaG | 15185 | 1 | — | 0230-area.js |
| areaTyped | 15189 | 1 | — | 0230-area.js |
| areaPairChanged | 15190 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15262 | 16 | — | 0230-area.js |
| findCrossings | 15282 | 35 | — | 0230-area.js |
| crossingsOver | 15320 | 12 | — | 0230-area.js |
| niceNumber | 15334 | 14 | — | 0230-area.js |
| short | 15348 | 1 | — | 0230-area.js |
| numberPart | 15350 | 4 | — | 0230-area.js |
| splitRoots | 15355 | 8 | — | 0230-area.js |
| computeArea | 15366 | 11 | — | 0230-area.js |
| areaNotDrawn | 15378 | 10 | — | 0230-area.js |
| areaKey | 15389 | 4 | — | 0230-area.js |
| showAreaMode | 15393 | 7 | — | 0230-area.js |
| setAreaMode | 15400 | 11 | — | 0230-area.js |
| revealArea | 15412 | 9 | — | 0230-area.js |
| computeAreaOnly | 15422 | 75 | — | 0230-area.js |
| seriesY | 15499 | 11 | — | 0230-area.js |
| drawArea | 15510 | 88 | — | 0230-area.js |
| fmtK | 15599 | 5 | — | 0230-area.js |
| revState | 15605 | 4 | — | 0230-area.js |
| revUndoable | 15609 | 12 | — | 0230-area.js |
| revRestore | 15621 | 7 | — | 0230-area.js |
| revOpen | 15629 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15648 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15649 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15651 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15656 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15668 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15671 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15686 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15720 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15727 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15735 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15756 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15766 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15770 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15825 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15827 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15965 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15992 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16075 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16219 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16251 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16264 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16280 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16281 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16283 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16295 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16308 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16315 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16319 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16330 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16536 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16553 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16718 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16736 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16739 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16763 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16783 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16790 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16815 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16828 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16894 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17007 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17042 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17055 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17085 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17107 | 1 | — | 0260-volume.js |
| shapeTo3d | 17109 | 7 | — | 0260-volume.js |
| buildVolume3d | 17116 | 143 | — | 0260-volume.js |
| volumeAuto | 17261 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17273 | 6 | — | 0260-volume.js |
| drawSphere | 17281 | 26 | — | 0260-volume.js |
| clearVolume | 17308 | 8 | — | 0260-volume.js |
| setVolumeShade | 17318 | 15 | — | 0260-volume.js |
| solidNow | 17341 | 7 | — | 0260-volume.js |
| showSolidValues | 17348 | 17 | — | 0260-volume.js |
| solidRefresh | 17366 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17371 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17378 | 30 | — | 0260-volume.js |
| volumeSetup | 17409 | 10 | — | 0260-volume.js |
| realRegion | 17429 | 10 | — | 0260-volume.js |
| findRealRegion | 17439 | 58 | — | 0260-volume.js |
| signChanges | 17498 | 9 | — | 0260-volume.js |
| polar | 17507 | 1 | — | 0260-volume.js |
| regionExpr | 17510 | 6 | — | 0260-volume.js |
| regionNumeric | 17518 | 10 | — | 0260-volume.js |
| regionDigits | 17529 | 1 | — | 0260-volume.js |
| regionExact | 17535 | 1 | — | 0260-volume.js |
| regionIntegral | 17538 | 9 | — | 0260-volume.js |
| aboutValue | 17548 | 1 | — | 0260-volume.js |
| computeVolume | 17551 | 32 | — | 0260-volume.js |
| encOffer | 17586 | 9 | — | 0260-volume.js |
| computeSurface | 17597 | 64 | — | 0260-volume.js |
| encD | 17684 | 1 | — | 0260-volume.js |
| encGrid | 17686 | 5 | — | 0260-volume.js |
| encParts | 17692 | 22 | — | 0260-volume.js |
| encEdge | 17716 | 14 | — | 0260-volume.js |
| nearSimples | 17731 | 12 | — | 0260-volume.js |
| nearSimple | 17743 | 1 | — | 0260-volume.js |
| shiftSq | 17745 | 1 | — | 0260-volume.js |
| encValues | 17747 | 1 | — | 0260-volume.js |
| encRound | 17749 | 39 | — | 0260-volume.js |
| encRect | 17790 | 33 | — | 0260-volume.js |
| encSum | 17825 | 28 | — | 0260-volume.js |
| encNumeric | 17855 | 6 | — | 0260-volume.js |
| encText | 17862 | 12 | — | 0260-volume.js |
| encExpr | 17876 | 13 | — | 0260-volume.js |
| encIntegral | 17891 | 20 | — | 0260-volume.js |
| encRegion | 17914 | 34 | — | 0260-volume.js |
| computeEnclosed | 17949 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18039 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18040 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18053 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18065 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18086 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18088 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18188 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18261 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18278 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18278 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18280 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18287 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18302 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18310 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18316 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18350 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18360 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18372 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18456 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18462 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18471 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18543 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18545 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18554 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18579 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18610 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18676 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18696 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18709 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18720 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18721 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18727 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18777 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18778 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18784 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18808 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18817 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18848 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18855 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18858 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18865 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18883 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18887 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18911 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18918 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18923 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18924 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19108 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19121 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19171 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19179 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19195 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19229 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19247 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19248 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19255 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19261 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19273 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19278 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19293 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19312 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19333 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19383 | 10 | — | 0290-3d-plot-1.js |
| labText | 19394 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19397 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19398 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19409 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19424 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19429 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19448 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19463 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19492 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19494 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19496 | 1 | — | 0290-3d-plot-1.js |
| digits | 19498 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19508 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19512 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19519 | 29 | — | 0290-3d-plot-1.js |
| digText | 19549 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19558 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19560 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19562 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19566 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19578 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19658 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19667 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19683 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19690 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19863 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19890 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19919 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19940 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19952 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19965 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19978 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20036 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20039 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20068 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20146 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20177 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20218 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20263 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20270 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20276 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20285 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20290 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20296 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20297 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20298 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20302 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20303 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20304 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20312 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20364 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20388 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20445 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20475 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20506 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20530 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20537 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20592 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20599 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20810 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20829 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20872 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20875 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20876 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20878 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20882 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20888 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21003 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21052 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21072 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21207 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21220 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21277 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21398 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21563 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21606 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21806 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21827 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21829 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21840 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21859 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21890 | 1 | — | 0310-3d-plot-3.js |
| pp | 21892 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21895 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21902 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21912 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21919 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21957 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21997 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22005 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22012 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22042 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22044 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22051 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22068 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22082 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22157 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22272 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22342 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22371 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22424 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22449 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22508 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22520 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22772 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22776 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23559 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23572 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23593 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23624 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23844 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23845 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23847 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23856 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23857 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23859 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23862 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23863 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23869 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23880 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23881 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23894 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23927 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23941 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23961 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23984 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24008 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24029 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24044 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24064 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24090 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24100 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24124 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24137 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24163 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24700 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24706 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24708 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24727 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24785 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24789 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24795 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24803 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24815 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25019 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25022 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25025 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25026 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25027 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25053 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25060 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25072 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25081 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25101 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25124 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25130 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25134 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25153 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25191 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25235 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25269 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25271 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25272 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25278 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25280 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25292 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25305 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25317 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25328 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25347 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25360 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25382 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25389 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25401 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25406 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25451 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25479 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25494 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25531 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25599 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25819 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25844 | 14 | — | 0380-user-definitions.js |
| noteNames | 25859 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25878 | 8 | — | 0380-user-definitions.js |
| noArgument | 25887 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25888 | 27 | — | 0380-user-definitions.js |
| renameDef | 25919 | 9 | — | 0380-user-definitions.js |
| defsNow | 25929 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25935 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25951 | 1 | — | 0380-user-definitions.js |
| openDefs | 25952 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26096 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26104 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26123 | 9 | — | 0390-exchange-rates.js |
| openRates | 26132 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26166 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26176 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26177 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26186 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26197 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26207 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26251 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26272 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26284 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26297 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26310 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26311 | 28 | — | 0400-history-search-selection.js |
| selKey | 26344 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26345 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26369 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26394 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26402 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26431 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26439 | 12 | — | 0400-history-search-selection.js |
| selMore | 26451 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26524 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26529 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26541 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26542 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26558 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26567 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26592 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26617 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26631 | 7 | — | 0410-memory-keys.js |
| showMemory | 26638 | 9 | — | 0410-memory-keys.js |
| memOp | 26653 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26670 | 3 | — | 0410-memory-keys.js |
| memAdd | 26673 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26732 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26737 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26754 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26764 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26770 | 5 | — | 0420-what-is-new.js |
| closeNews | 26777 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26778 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26829 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26852 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26853 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26856 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26867 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26869 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26898 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26908 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26913 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26922 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26972 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26974 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26990 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26999 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27008 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27026 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27048 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27066 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27075 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27092 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27095 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27101 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27110 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27120 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27131 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27155 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27176 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27177 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27191 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27197 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27203 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27218 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27322 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27329 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27357 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27363 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27372 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27379 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27386 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27388 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27394 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27399 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27404 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27405 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27406 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27415 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27420 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27431 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27438 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27462 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27465 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27482 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27513 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27520 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27523 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27526 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27530 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27541 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27560 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27779 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27797 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27799 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27807 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27810 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27819 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27826 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27833 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27861 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27862 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27866 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27878 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27892 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27954 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27987 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28075 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28088 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28121 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28185 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28187 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28225 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28235 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28241 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28244 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28250 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28252 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28254 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28256 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28273 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28274 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28278 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28337 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28347 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28357 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28455 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28529 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28578 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28652 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28692 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28698 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28756 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28763 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28765 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28785 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28786 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28787 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28789 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28792 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28793 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28839 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28854 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28858 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28864 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28870 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28916 | 1 | — | 0450-conversion.js |
| fuelFrom | 28917 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28920 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28939 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28941 | 5 | — | 0460-statistics-1.js |
| statNum | 28947 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28962 | 5 | — | 0460-statistics-1.js |
| statVal | 28971 | 4 | — | 0460-statistics-1.js |
| statPlain | 28983 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28994 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29006 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29018 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29031 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29038 | 4 | — | 0460-statistics-1.js |
| statMedian | 29048 | 1 | — | 0460-statistics-1.js |
| statSum | 29052 | 5 | — | 0460-statistics-1.js |
| statOne | 29058 | 17 | — | 0460-statistics-1.js |
| allSame | 29078 | 1 | — | 0460-statistics-1.js |
| statLine | 29081 | 17 | — | 0460-statistics-1.js |
| statR2 | 29100 | 10 | — | 0460-statistics-1.js |
| statModels | 29111 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29230 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29243 | 20 | — | 0460-statistics-1.js |
| slipKey | 29291 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29293 | 155 | — | 0460-statistics-1.js |
| importDecode | 29463 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29480 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29501 | 7 | — | 0460-statistics-1.js |
| importParse | 29509 | 33 | — | 0460-statistics-1.js |
| importFailText | 29542 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29553 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29568 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29643 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29667 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29673 | 2 | — | 0460-statistics-1.js |
| noteWord | 29677 | 1 | — | 0460-statistics-1.js |
| noteUses | 29679 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29693 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30367 | 9 | — | 0460-statistics-1.js |
| DISTS | 30377 | 7 | — | 0460-statistics-1.js |
| distCheck | 30386 | 7 | — | 0460-statistics-1.js |
| distPdf | 30394 | 14 | — | 0460-statistics-1.js |
| distMoments | 30429 | 7 | — | 0470-statistics-2.js |
| distRange | 30436 | 8 | — | 0470-statistics-2.js |
| distExpr | 30450 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30467 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30510 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30538 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30554 | 8 | — | 0470-statistics-2.js |
| tickNum | 30562 | 1 | — | 0470-statistics-2.js |
| binStep | 30566 | 10 | — | 0470-statistics-2.js |
| statPoly | 30577 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30598 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30600 | 1 | — | 0470-statistics-2.js |
| statsNow | 30606 | 1 | — | 0470-statistics-2.js |
| statsWith | 30613 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30625 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30648 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30662 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31400 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31787 | 1 | — | 0480-tools-1.js |
| toolMatches | 31788 | 6 | — | 0480-tools-1.js |
| toolTexts | 31799 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31812 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31821 | 4 | — | 0480-tools-1.js |
| toolMoment | 31830 | 1 | — | 0480-tools-1.js |
| toolCopy | 31831 | 1 | — | 0480-tools-1.js |
| toolKeep | 31832 | 1 | — | 0480-tools-1.js |
| toolMemo | 31834 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31835 | 1 | — | 0480-tools-1.js |
| itApi | 31836 | 8 | — | 0480-tools-1.js |
| loadCAD | 31845 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31851 | 4 | — | 0480-tools-1.js |
| cadApi | 31855 | 12 | — | 0480-tools-1.js |
| openCAD | 31867 | 4 | — | 0480-tools-1.js |
| pickCad | 31873 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31898 | 8 | — | 0480-tools-1.js |
| cadArrived | 31906 | 26 | — | 0480-tools-1.js |
| loadAR | 31933 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31936 | 4 | — | 0480-tools-1.js |
| arApi | 31942 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31949 | 3 | — | 0480-tools-1.js |
| loadTech | 31955 | 4 | — | 0480-tools-1.js |
| jsonOf | 31959 | 1 | — | 0480-tools-1.js |
| techApi | 31960 | 23 | — | 0480-tools-1.js |
| openTech | 31983 | 3 | — | 0480-tools-1.js |
| addToolLine | 31988 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32003 | 1 | — | 0480-tools-1.js |
| itKindOf | 32008 | 15 | — | 0480-tools-1.js |
| itWork | 32023 | 4 | — | 0480-tools-1.js |
| itPreview | 32028 | 8 | — | 0480-tools-1.js |
| itCommit | 32037 | 11 | — | 0480-tools-1.js |
| updateItBand | 32051 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32067 | 3 | — | 0480-tools-1.js |
| useTool | 32070 | 11 | — | 0480-tools-1.js |
| toolRow | 32081 | 5 | — | 0480-tools-1.js |
| openTools | 32086 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32152 | 2 | — | 0480-tools-1.js |
| PV | 32155 | 23 | — | 0480-tools-1.js |
| PHYS | 32180 | 144 | — | 0480-tools-1.js |
| sigDigits | 32325 | 8 | — | 0480-tools-1.js |
| sigRound | 32335 | 13 | — | 0480-tools-1.js |
| unitShow | 32349 | 1 | — | 0480-tools-1.js |
| supNum | 32350 | 1 | — | 0480-tools-1.js |
| unitDim | 32353 | 8 | — | 0480-tools-1.js |
| physValue | 32363 | 15 | — | 0480-tools-1.js |
| physParse | 32379 | 6 | — | 0480-tools-1.js |
| physSolve | 32386 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32427 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32628 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32629 | 1 | — | 0480-tools-1.js |
| prRng | 32632 | 5 | — | 0480-tools-1.js |
| prGcd | 32637 | 1 | — | 0480-tools-1.js |
| prQ | 32638 | 1 | — | 0480-tools-1.js |
| prQtext | 32639 | 1 | — | 0480-tools-1.js |
| prPoly | 32642 | 9 | — | 0480-tools-1.js |
| prMake | 32652 | 75 | — | 0480-tools-1.js |
| prSteps | 32728 | 1 | — | 0480-tools-1.js |
| prAsk | 32729 | 6 | — | 0480-tools-1.js |
| prAnswer | 32736 | 8 | — | 0480-tools-1.js |
| prParts | 32745 | 7 | — | 0480-tools-1.js |
| prJudge | 32753 | 23 | — | 0480-tools-1.js |
| prHint | 32777 | 11 | — | 0480-tools-1.js |
| prRedo | 32788 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32789 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32790 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32794 | 2 | — | 0480-tools-1.js |
| prIsIT | 32796 | 1 | — | 0480-tools-1.js |
| prSub | 32797 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32798 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32799 | 76 | — | 0480-tools-1.js |
| prAskIT | 32875 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32901 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32913 | 18 | — | 0480-tools-1.js |
| prHintIT | 32932 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32960 | 32 | — | 0480-tools-1.js |
| itGoName | 33108 | 6 | — | 0490-tools-2.js |
| itGo | 33114 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33119 | 23 | — | 0490-tools-2.js |
| openITIndex | 33142 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33156 | 13 | — | 0490-tools-2.js |
| prPrint | 33169 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33179 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33289 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33373 | 1 | — | 0490-tools-2.js |
| cardOf | 33382 | 1 | — | 0490-tools-2.js |
| levelName | 33383 | 1 | — | 0490-tools-2.js |
| openLearn | 33384 | 30 | — | 0490-tools-2.js |
| cardGraph | 33415 | 34 | — | 0490-tools-2.js |
| cardExample | 33453 | 18 | — | 0490-tools-2.js |
| cardSection | 33471 | 1 | — | 0490-tools-2.js |
| symLearned | 33488 | 1 | — | 0490-tools-2.js |
| symDictInto | 33489 | 26 | — | 0490-tools-2.js |
| symExample | 33519 | 7 | — | 0490-tools-2.js |
| symSlider | 33527 | 25 | — | 0490-tools-2.js |
| openSymCard | 33553 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33580 | 33 | — | 0490-tools-2.js |
| openCard | 33614 | 34 | — | 0490-tools-2.js |
| autoArgs | 33649 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33659 | 27 | — | 0490-tools-2.js |
| keyWhere | 33690 | 8 | — | 0490-tools-2.js |
| howShown | 33698 | 1 | — | 0490-tools-2.js |
| howGo | 33699 | 1 | — | 0490-tools-2.js |
| howRow | 33700 | 9 | — | 0490-tools-2.js |
| cardForLine | 33710 | 24 | — | 0490-tools-2.js |
| cardKeys | 33735 | 1 | — | 0490-tools-2.js |
| cardHow | 33740 | 7 | — | 0490-tools-2.js |
| lsE | 33748 | 1 | — | 0490-tools-2.js |
| lsS | 33749 | 1 | — | 0490-tools-2.js |
| ownText | 33751 | 1 | — | 0490-tools-2.js |
| lessonFill | 33762 | 10 | — | 0490-tools-2.js |
| prHow | 33774 | 1 | — | 0490-tools-2.js |
| unitSheet | 33777 | 10 | — | 0490-tools-2.js |
| newestLine | 33790 | 1 | — | 0490-tools-2.js |
| openToolId | 33791 | 1 | — | 0490-tools-2.js |
| open3dTry | 33792 | 7 | — | 0490-tools-2.js |
| needLine | 33799 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33800 | 36 | — | 0490-tools-2.js |
| openAppCard | 33836 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33855 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33860 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33868 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33880 | 8 | — | 0500-lists.js |
| openLists | 33888 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33898 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33965 | 2 | — | 0510-result-actions.js |
| copyActs | 33967 | 1 | — | 0510-result-actions.js |
| valueSheet | 33968 | 6 | — | 0510-result-actions.js |
| resultSheet | 33982 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33995 | 7 | — | 0510-result-actions.js |
| keepResult | 34009 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34182 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34387 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34424 | 11 | — | 0520-settings.js |
| fitBar | 34441 | 8 | — | 0520-settings.js |
| fitEntry | 34459 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34475 | 10 | — | 0520-settings.js |
| precisionSheet | 34486 | 14 | — | 0520-settings.js |
| cycle | 34500 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34526 | 5 | — | 0530-about.js |
| shareApp | 34532 | 6 | — | 0530-about.js |
| sendFeedback | 34540 | 9 | — | 0530-about.js |
| openAbout | 34549 | 51 | — | 0530-about.js |
| loadLicenses | 34601 | 10 | — | 0530-about.js |
| openLicenses | 34611 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34641 | 1 | — | 0540-pro.js |
| proPrompt | 34647 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34684 | 5 | — | 0540-pro.js |
| openTerms | 34692 | 1 | — | 0540-pro.js |
| cautionLine | 34698 | 4 | — | 0540-pro.js |
| joinSentences | 34703 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34708 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34720 | 1 | — | 0540-pro.js |
| PRO_LINE | 34722 | 24 | — | 0540-pro.js |
| PRO_INFO | 34747 | 32 | — | 0540-pro.js |
| proFeatures | 34783 | 7 | — | 0540-pro.js |
| proIco | 34813 | 6 | — | 0540-pro.js |
| freeFeatures | 34820 | 6 | — | 0540-pro.js |
| openPro | 34826 | 7 | — | 0540-pro.js |
| proStrip | 34837 | 18 | — | 0540-pro.js |
| fillPro | 34855 | 78 | — | 0540-pro.js |
| buyPro | 34933 | 4 | — | 0540-pro.js |
| restorePro | 34937 | 5 | — | 0540-pro.js |
| proChanged | 34943 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34959 | 30 | — | 0550-export.js |
| plainNumber | 34994 | 4 | — | 0550-export.js |
| clearHistImport | 35006 | 4 | histImport | 0550-export.js |
| importHistory | 35010 | 6 | histImport | 0550-export.js |
| csvContext | 35031 | 6 | — | 0550-export.js |
| readContext | 35037 | 13 | — | 0550-export.js |
| mapSnapshot | 35050 | 1 | — | 0550-export.js |
| fitFormOk | 35055 | 1 | — | 0550-export.js |
| histArith | 35056 | 1 | — | 0550-export.js |
| histValueOk | 35057 | 1 | — | 0550-export.js |
| saysExact | 35060 | 1 | — | 0550-export.js |
| keptValueOk | 35061 | 1 | — | 0550-export.js |
| histDec | 35069 | 1 | — | 0550-export.js |
| histKindCell | 35077 | 1 | — | 0550-export.js |
| histValueCell | 35085 | 1 | — | 0550-export.js |
| histSolFits | 35088 | 9 | — | 0550-export.js |
| histValueFits | 35100 | 21 | — | 0550-export.js |
| histToolFromFile | 35125 | 15 | — | 0550-export.js |
| withZeros | 35142 | 1 | — | 0550-export.js |
| histKeyExpr | 35143 | 1 | — | 0550-export.js |
| histFromComma | 35145 | 7 | — | 0550-export.js |
| histFromFile | 35156 | 6 | — | 0550-export.js |
| histExprFromFile | 35165 | 4 | — | 0550-export.js |
| histMinute | 35171 | 1 | — | 0550-export.js |
| histFileSame | 35184 | 23 | — | 0550-export.js |
| histAnswerKey | 35210 | 6 | — | 0550-export.js |
| histSameLine | 35219 | 2 | — | 0550-export.js |
| renumberRead | 35225 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35240 | 6 | — | 0550-export.js |
| parseHistoryFile | 35247 | 93 | — | 0550-export.js |
| histCsvKey | 35365 | 1 | — | 0550-export.js |
| readHistoryFile | 35374 | 85 | histPinned | 0550-export.js |
| historyFileText | 35463 | 1 | — | 0550-export.js |
| exportHistory | 35466 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35497 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35502 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35510 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35520 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35526 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35535 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35553 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35583 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35606 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35613 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35648 | 7 | — | 0570-back-pause.js |
| resetKeys | 35659 | 5 | — | 0570-back-pause.js |
| resetSheet | 35664 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35689 | 12 | — | 0570-back-pause.js |
| undoReady | 35703 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35707 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35709 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35712 | 7 | — | 0570-back-pause.js |
| resetAll | 35719 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35749 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35758 | 23 | — | 0570-back-pause.js |
| defsOf | 35781 | 1 | — | 0570-back-pause.js |
| namesGone | 35783 | 10 | — | 0570-back-pause.js |
| putBackLater | 35796 | 7 | — | 0570-back-pause.js |
| lostSheet | 35805 | 10 | — | 0570-back-pause.js |
| resetUndo | 35815 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35876 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35885 | 4 | — | 0570-back-pause.js |
| plainObj | 35889 | 1 | — | 0570-back-pause.js |
| keptInner | 35891 | 1 | — | 0570-back-pause.js |
| nameOk | 35893 | 1 | — | 0570-back-pause.js |
| textOk | 35894 | 1 | — | 0570-back-pause.js |
| defVarOk | 35895 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35896 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35899 | 2 | — | 0570-back-pause.js |
| backupValue | 35902 | 57 | — | 0570-back-pause.js |
| backupCheck | 35962 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36011 | 4 | — | 0570-back-pause.js |
| utf8Size | 36036 | 10 | — | 0570-back-pause.js |
| megabytes | 36046 | 1 | — | 0570-back-pause.js |
| groupedInt | 36047 | 1 | — | 0570-back-pause.js |
| backupOver | 36049 | 35 | — | 0570-back-pause.js |
| backupData | 36085 | 24 | — | 0570-back-pause.js |
| backupExport | 36109 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36146 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36160 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36178 | 13 | — | 0570-back-pause.js |
| backupArrived | 36192 | 7 | — | 0570-back-pause.js |
| backupSheet | 36200 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36230 | 1 | — | 0570-back-pause.js |
| defineEach | 36232 | 12 | — | 0570-back-pause.js |
| backupApply | 36244 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36295 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36296 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36329 | 3 | — | 0580-boot.js |
| activeSkin | 36332 | 1 | — | 0580-boot.js |
| skinFace | 36334 | 6 | — | 0580-boot.js |
| openSettingAt | 36341 | 8 | — | 0580-boot.js |
| openThemes | 36350 | 5 | — | 0580-boot.js |
| closeSkinTip | 36360 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36361 | 21 | skinTip | 0580-boot.js |
| tellBars | 36385 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36395 | 7 | — | 0580-boot.js |
| addKeyHint | 36403 | 4 | — | 0580-boot.js |
| syncKeyHints | 36407 | 6 | — | 0580-boot.js |
| fitKeyHints | 36415 | 13 | — | 0580-boot.js |
| applyTheme | 36429 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36460 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36484 | 20 | — | 0580-boot.js |
| chooseLanguage | 36507 | 5 | — | 0580-boot.js |
| langAutoLabel | 36513 | 5 | — | 0580-boot.js |
| langAutoNote | 36518 | 1 | — | 0580-boot.js |
| setLanguage | 36519 | 25 | — | 0580-boot.js |
| boot | 36568 | 28 | — | 0580-boot.js |
| startupMark | 36601 | 8 | — | 0580-boot.js |
| startEngine | 36609 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
