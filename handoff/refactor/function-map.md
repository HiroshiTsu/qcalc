# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,596、ページの関数の一番上の関数 1,598、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22782 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30589 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29618 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24167 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22526 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5158 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27476 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25595 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34091 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16332 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13432 | 200 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24812 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21612 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32340 | 193 | tools | 0480-tools-1.js |
| openWhole | 8885 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18926 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20605 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31327 | 176 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19692 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16555 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21404 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29218 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11202 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25904 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32098 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17120 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16077 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15831 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14129 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21078 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11364 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1625 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2616 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27710 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1499 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10637 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1632 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2122 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2357 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26077 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8019 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2581 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26205 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29491 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1629 | 46 | 2 | keepLine, releaseKept |
| histSel | 1607 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1634 | 7 | 2 | liveCell, liveCellOff |
| page | 1916 | 7 | 2 | setPage, settingsChanged |
| sugData | 12275 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36224 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1607 | 4 | 2 | closeNews, showNews |
| memory | 1609 | 4 | 2 | memAdd, memOp |
| fromBand | 1635 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 521 | 3 | 2 | ansAgain, ansBack |
| committing | 5135 | 3 | 2 | commit, commitWork |
| stopping | 5135 | 3 | 2 | commit, commitWork |
| skinTip | 36289 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1607 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1634 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1705 | 2 | 2 | autoFold, foldKeys |
| refitT | 692 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 773 | 1 | 2 | openSettings, saveSettings |
| livePending | 1633 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5135 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11735 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12275 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34911 | 1 | 2 | clearHistImport, importHistory |
| S | 741 | 79 | 1 | openSettings |
| NF | 812 | 45 | 1 | applyNumFmt |
| commaMode | 812 | 35 | 1 | applyNumFmt |
| engineReady | 3175 | 11 | 1 | startEngine |
| ansNos | 1516 | 8 | 1 | setAnsNos |
| PRO | 1066 | 6 | 1 | proChanged |
| keysFolded | 2166 | 6 | 1 | foldKeys |
| dualKeys | 2122 | 5 | 1 | applyDualKeys |
| histTouching | 1648 | 4 | 1 | histTouchEnd |
| rpnKeys | 2075 | 4 | 1 | buildKeypad |
| digitsSeen | 26920 | 4 | 1 | digitsMark |
| histReveal | 1638 | 3 | 1 | revealHistLine |
| pinch | 1765 | 3 | 1 | bindPinch |
| engineName | 34424 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 531 | 2 | 1 | setAnsFromPage |
| liveRes | 1633 | 2 | 1 | showPreview |
| progEl | 2294 | 2 | 1 | progBand |
| previewTimer | 3175 | 2 | 1 | exprChanged |
| busyTimer | 5135 | 2 | 1 | commitWork |
| flashTimer | 5429 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 692 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 330 | 1 | — | 0020-helpers.js |
| trf | 333 | 1 | — | 0020-helpers.js |
| debounce | 338 | 1 | — | 0020-helpers.js |
| vibrate | 339 | 1 | — | 0020-helpers.js |
| own | 343 | 1 | — | 0020-helpers.js |
| toast | 348 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 361 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 366 | 4 | — | 0020-helpers.js |
| copyText | 372 | 4 | — | 0020-helpers.js |
| openUrl | 376 | 4 | — | 0020-helpers.js |
| manualLang | 390 | 1 | — | 0020-helpers.js |
| manualUrl | 391 | 1 | — | 0020-helpers.js |
| manualPdf | 392 | 1 | — | 0020-helpers.js |
| loadManual | 393 | 11 | — | 0020-helpers.js |
| openManualWeb | 405 | 4 | — | 0020-helpers.js |
| openManual | 410 | 13 | — | 0020-helpers.js |
| renderManual | 423 | 32 | — | 0020-helpers.js |
| manualGo | 455 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 537 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 670 | 1 | — | 0040-settings.js |
| clampText | 671 | 1 | — | 0040-settings.js |
| textFactor | 672 | 1 | — | 0040-settings.js |
| textScale | 673 | 1 | — | 0040-settings.js |
| histScale | 674 | 1 | — | 0040-settings.js |
| wrapMode | 682 | 1 | — | 0040-settings.js |
| wrapChars | 683 | 1 | — | 0040-settings.js |
| applyWrap | 684 | 5 | — | 0040-settings.js |
| applyTextSize | 693 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 709 | 5 | refitT | 0040-settings.js |
| setTextFactor | 716 | 8 | — | 0040-settings.js |
| saveSettings | 774 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 794 | 4 | — | 0050-number-format.js |
| localeFormat | 801 | 11 | — | 0050-number-format.js |
| groupLike | 819 | 14 | — | 0050-number-format.js |
| applyNumFmt | 834 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 864 | 13 | — | 0050-number-format.js |
| isDigit | 877 | 1 | — | 0050-number-format.js |
| ungroupDots | 883 | 4 | — | 0050-number-format.js |
| toInternal | 887 | 10 | — | 0050-number-format.js |
| toDisplay | 898 | 8 | — | 0050-number-format.js |
| mathSource | 922 | 13 | — | 0050-number-format.js |
| commaMath | 936 | 17 | — | 0050-number-format.js |
| decSign | 954 | 1 | — | 0050-number-format.js |
| digitSpaces | 966 | 22 | — | 0050-number-format.js |
| groupedRun | 991 | 11 | — | 0050-number-format.js |
| inverseProblem | 1005 | 7 | — | 0050-number-format.js |
| treeProblem | 1014 | 8 | — | 0050-number-format.js |
| formatProblem | 1022 | 32 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1067 | 8 | — | 0060-pro.js |
| proOffered | 1075 | 1 | — | 0060-pro.js |
| hasPro | 1076 | 1 | — | 0060-pro.js |
| proGate | 1147 | 6 | — | 0060-pro.js |
| maxPrecision | 1153 | 1 | — | 0060-pro.js |
| try3dLeft | 1163 | 4 | — | 0060-pro.js |
| can3d | 1167 | 1 | — | 0060-pro.js |
| may3d | 1169 | 1 | — | 0060-pro.js |
| open3dOk | 1171 | 6 | — | 0060-pro.js |
| startTry3d | 1177 | 6 | — | 0060-pro.js |
| endTry3d | 1184 | 7 | — | 0060-pro.js |
| showTry3d | 1191 | 1 | — | 0060-pro.js |
| trycadLeft | 1196 | 1 | — | 0060-pro.js |
| trycadMark | 1200 | 1 | — | 0060-pro.js |
| trycadWasOn | 1201 | 1 | — | 0060-pro.js |
| cadOk | 1202 | 12 | — | 0060-pro.js |
| endTrycad | 1214 | 6 | — | 0060-pro.js |
| left3d | 1222 | 6 | — | 0060-pro.js |
| reviewApi | 1252 | 4 | — | 0060-pro.js |
| reviewRec | 1256 | 1 | — | 0060-pro.js |
| installTime | 1264 | 6 | — | 0060-pro.js |
| reviewWhy | 1271 | 22 | — | 0060-pro.js |
| reviewMoment | 1294 | 6 | — | 0060-pro.js |
| askReview | 1300 | 6 | — | 0060-pro.js |
| reviewNote | 1306 | 1 | — | 0060-pro.js |
| noteUse | 1312 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1317 | 9 | — | 0060-pro.js |
| reviewDone | 1327 | 7 | — | 0060-pro.js |
| decimalsOnly | 1341 | 1 | — | 0060-pro.js |
| optsFor | 1342 | 4 | — | 0060-pro.js |
| addNotes | 1349 | 4 | — | 0060-pro.js |
| exactBeside | 1356 | 4 | — | 0060-pro.js |
| plainerForms | 1360 | 16 | — | 0060-pro.js |
| engineOpts | 1376 | 7 | — | 0060-pro.js |
| timeLimit | 1406 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1424 | 14 | — | 0070-history.js |
| histLineCheck | 1464 | 16 | — | 0070-history.js |
| validAnsNo | 1480 | 1 | — | 0070-history.js |
| histNoOf | 1498 | 1 | — | 0070-history.js |
| numberLines | 1501 | 6 | histNo | 0070-history.js |
| ansSkip | 1515 | 1 | — | 0070-history.js |
| setAnsNos | 1524 | 4 | ansNos | 0070-history.js |
| ansOf | 1530 | 13 | — | 0070-history.js |
| ansFollowHistory | 1545 | 12 | — | 0070-history.js |
| ansNowIndex | 1558 | 6 | — | 0070-history.js |
| toAsk | 1579 | 1 | — | 0070-history.js |
| askUses | 1580 | 16 | — | 0070-history.js |
| saveHistoryNow | 1597 | 1 | — | 0070-history.js |
| trimHistory | 1600 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1659 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1665 | 1 | — | 0080-elements-1.js |
| histUser | 1666 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1667 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1693 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1708 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1719 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1741 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1747 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1766 | 1 | — | 0080-elements-1.js |
| pinchApply | 1769 | 9 | — | 0080-elements-1.js |
| freezeLong | 1782 | 9 | — | 0080-elements-1.js |
| thawLong | 1791 | 1 | — | 0080-elements-1.js |
| bindPinch | 1792 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1902 | 1 | — | 0080-elements-1.js |
| makeKey | 1941 | 44 | — | 0080-elements-1.js |
| bindPress | 1988 | 26 | — | 0080-elements-1.js |
| openVarPop | 2017 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2031 | 1 | — | 0080-elements-1.js |
| symPage | 2035 | 23 | — | 0080-elements-1.js |
| symFields | 2059 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2076 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2124 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2147 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2148 | 12 | — | 0080-elements-1.js |
| foldKeys | 2167 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2183 | 35 | — | 0080-elements-1.js |
| setPage | 2218 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2231 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2244 | 9 | — | 0080-elements-1.js |
| progOn | 2264 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2265 | 4 | — | 0080-elements-1.js |
| progType | 2270 | 7 | — | 0080-elements-1.js |
| progInt | 2278 | 5 | — | 0080-elements-1.js |
| progParts | 2283 | 11 | — | 0080-elements-1.js |
| progBand | 2295 | 10 | progEl | 0080-elements-1.js |
| progSave | 2305 | 1 | — | 0080-elements-1.js |
| rpnClean | 2321 | 9 | — | 0080-elements-1.js |
| rpnItem | 2331 | 8 | — | 0080-elements-1.js |
| rpnLine | 2340 | 1 | — | 0080-elements-1.js |
| rpnFill | 2342 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2349 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2356 | 1 | — | 0080-elements-1.js |
| rpnSave | 2358 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2359 | 1 | — | 0080-elements-1.js |
| rpnKey | 2363 | 7 | — | 0080-elements-1.js |
| rpnArg | 2373 | 14 | — | 0080-elements-1.js |
| rpnWork | 2390 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2400 | 1 | — | 0080-elements-1.js |
| rpnTake | 2401 | 15 | — | 0080-elements-1.js |
| rpnOp | 2416 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2441 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2452 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2463 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2469 | 7 | — | 0080-elements-1.js |
| rpnShown | 2480 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2493 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2524 | 6 | — | 0080-elements-1.js |
| progRefresh | 2531 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2536 | 37 | — | 0080-elements-1.js |
| offerUndo | 2582 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2587 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2605 | 8 | — | 0080-elements-1.js |
| tgt | 2617 | 1 | — | 0080-elements-1.js |
| targetChanged | 2618 | 1 | — | 0080-elements-1.js |
| boxSelected | 2620 | 1 | — | 0080-elements-1.js |
| insert | 2621 | 32 | — | 0080-elements-1.js |
| naturalKey | 2658 | 17 | — | 0080-elements-1.js |
| naturalMove | 2677 | 11 | — | 0080-elements-1.js |
| mlOn | 2695 | 1 | — | 0080-elements-1.js |
| mlSetup | 2706 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2735 | 1 | — | 0080-elements-1.js |
| mlFromField | 2738 | 12 | — | 0080-elements-1.js |
| mlChanged | 2751 | 12 | — | 0080-elements-1.js |
| mlWords | 2764 | 5 | — | 0080-elements-1.js |
| mlTeX | 2774 | 15 | — | 0080-elements-1.js |
| mlInsert | 2790 | 11 | — | 0080-elements-1.js |
| mlAction | 2802 | 9 | — | 0080-elements-1.js |
| action | 2811 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2901 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3019 | 14 | — | 0080-elements-1.js |
| autosize | 3033 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3055 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3062 | 15 | — | 0080-elements-1.js |
| revealX | 3077 | 15 | — | 0080-elements-1.js |
| focusExpr | 3092 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3110 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3142 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3158 | 7 | — | 0090-elements-2.js |
| normalizeField | 3165 | 7 | — | 0090-elements-2.js |
| noteField | 3182 | 9 | — | 0090-elements-2.js |
| stepField | 3191 | 13 | — | 0090-elements-2.js |
| syncTyping | 3206 | 1 | — | 0090-elements-2.js |
| exprChanged | 3207 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3228 | 1 | — | 0090-elements-2.js |
| updateMathView | 3232 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3262 | 8 | — | 0090-elements-2.js |
| mathMarks | 3273 | 9 | — | 0090-elements-2.js |
| naturalSource | 3285 | 8 | — | 0090-elements-2.js |
| revealAt | 3293 | 10 | — | 0090-elements-2.js |
| revealIn | 3304 | 5 | — | 0090-elements-2.js |
| inputNotes | 3344 | 82 | — | 0090-elements-2.js |
| withNotes | 3427 | 10 | — | 0090-elements-2.js |
| previewFor | 3439 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3466 | 9 | — | 0090-elements-2.js |
| previewRefs | 3478 | 9 | — | 0090-elements-2.js |
| runPreview | 3487 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3523 | 16 | — | 0090-elements-2.js |
| shownText | 3540 | 6 | — | 0090-elements-2.js |
| displayResult | 3546 | 6 | — | 0090-elements-2.js |
| copyResultText | 3554 | 5 | — | 0090-elements-2.js |
| latexOf | 3562 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3596 | 20 | — | 0090-elements-2.js |
| ungroupText | 3618 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3624 | 4 | — | 0090-elements-2.js |
| resultText | 3628 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3639 | 40 | — | 0090-elements-2.js |
| supText | 3692 | 1 | — | 0090-elements-2.js |
| topApprox | 3694 | 13 | — | 0090-elements-2.js |
| resultLines | 3708 | 7 | — | 0090-elements-2.js |
| hasUnits | 3716 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3722 | 7 | — | 0090-elements-2.js |
| numberNodes | 3732 | 41 | — | 0090-elements-2.js |
| plainInto | 3774 | 14 | — | 0090-elements-2.js |
| groupText | 3794 | 14 | — | 0090-elements-2.js |
| mathWords | 3812 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3876 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3907 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3944 | 7 | — | 0090-elements-2.js |
| showResult | 3951 | 20 | — | 0090-elements-2.js |
| showReply | 3971 | 1 | — | 0090-elements-2.js |
| fitLines | 3974 | 27 | — | 0090-elements-2.js |
| isMathWord | 4004 | 1 | — | 0090-elements-2.js |
| mathResult | 4007 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4148 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4149 | 6 | — | 0090-elements-2.js |
| endsOpen | 4156 | 1 | — | 0090-elements-2.js |
| localMessage | 4157 | 13 | — | 0090-elements-2.js |
| sayable | 4178 | 1 | — | 0090-elements-2.js |
| POLE | 4179 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4180 | 1 | — | 0090-elements-2.js |
| typedCall | 4182 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4193 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4206 | 1 | — | 0100-giac-1.js |
| casKind | 4207 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4226 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4238 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4248 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4258 | 10 | — | 0100-giac-1.js |
| casHint | 4269 | 13 | — | 0100-giac-1.js |
| casLoad | 4285 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4289 | 9 | — | 0100-giac-1.js |
| casFailText | 4300 | 1 | — | 0100-giac-1.js |
| casPlain | 4307 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4308 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4313 | 6 | — | 0100-giac-1.js |
| casSame | 4321 | 5 | — | 0100-giac-1.js |
| casNum | 4342 | 6 | — | 0100-giac-1.js |
| casClose | 4350 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4355 | 1 | — | 0100-giac-1.js |
| listOf | 4356 | 1 | — | 0100-giac-1.js |
| casCheck | 4357 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4465 | 5 | — | 0100-giac-1.js |
| casDefinite | 4475 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4527 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4559 | 23 | — | 0100-giac-1.js |
| topSplit | 4583 | 9 | — | 0100-giac-1.js |
| casAngled | 4598 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4604 | 12 | — | 0100-giac-1.js |
| casTry | 4616 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4751 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4770 | 65 | — | 0100-giac-1.js |
| topArgs | 4836 | 10 | — | 0100-giac-1.js |
| orderNote | 4850 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4853 | 1 | — | 0100-giac-1.js |
| engineForm | 4854 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4855 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4856 | 47 | — | 0100-giac-1.js |
| exactAgain | 4914 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4925 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4962 | 15 | — | 0100-giac-1.js |
| quantityName | 4977 | 1 | — | 0100-giac-1.js |
| dimText | 4979 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4991 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4996 | 25 | — | 0100-giac-1.js |
| showPreview | 5029 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5041 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5042 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5043 | 36 | — | 0100-giac-1.js |
| inchHint | 5082 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5093 | 1 | — | 0100-giac-1.js |
| symbolNote | 5096 | 20 | — | 0100-giac-1.js |
| inchNote | 5116 | 11 | — | 0100-giac-1.js |
| cutMessage | 5128 | 6 | — | 0100-giac-1.js |
| commit | 5146 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5158 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5423 | 1 | — | 0100-giac-1.js |
| keptStale | 5424 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5426 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5430 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5437 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5481 | 19 | — | 0100-giac-1.js |
| releaseKept | 5502 | 31 | kept | 0100-giac-1.js |
| keptCut | 5539 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5587 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5611 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5621 | 16 | — | 0100-giac-1.js |
| definitionMade | 5637 | 27 | — | 0100-giac-1.js |
| setInput | 5664 | 8 | — | 0100-giac-1.js |
| hasAns | 5678 | 1 | — | 0110-giac-2.js |
| ansResolved | 5679 | 13 | — | 0110-giac-2.js |
| ansAgain | 5697 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5721 | 7 | — | 0110-giac-2.js |
| announce | 5752 | 7 | — | 0110-giac-2.js |
| formBoxes | 5785 | 1 | — | 0110-giac-2.js |
| cfRow | 5787 | 1 | — | 0110-giac-2.js |
| cfCol | 5788 | 1 | — | 0110-giac-2.js |
| cfOp | 5789 | 1 | — | 0110-giac-2.js |
| cfBig | 5790 | 1 | — | 0110-giac-2.js |
| cfT | 5791 | 1 | — | 0110-giac-2.js |
| cfLbl | 5792 | 1 | — | 0110-giac-2.js |
| textWidth | 5892 | 1 | — | 0110-giac-2.js |
| cfTeX | 5894 | 1 | — | 0110-giac-2.js |
| renderTeX | 5895 | 4 | — | 0110-giac-2.js |
| scanBox | 5903 | 11 | — | 0110-giac-2.js |
| boxText | 5915 | 5 | — | 0110-giac-2.js |
| isName | 5920 | 1 | — | 0110-giac-2.js |
| asUnknown | 5923 | 5 | — | 0110-giac-2.js |
| formUnknown | 5931 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5933 | 9 | — | 0110-giac-2.js |
| formVar | 5943 | 5 | — | 0110-giac-2.js |
| formValue | 5948 | 10 | — | 0110-giac-2.js |
| eqNames | 5959 | 4 | — | 0110-giac-2.js |
| countEq | 5963 | 1 | — | 0110-giac-2.js |
| formProblems | 5965 | 36 | — | 0110-giac-2.js |
| formMissing | 6002 | 9 | — | 0110-giac-2.js |
| openForm | 6012 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6135 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6197 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6221 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6271 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6275 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6310 | 7 | — | 0110-giac-2.js |
| showCellPos | 6317 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6322 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6350 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6360 | 1 | — | 0110-giac-2.js |
| buildEquations | 6361 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6395 | 2 | — | 0110-giac-2.js |
| removeEquation | 6397 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6408 | 6 | — | 0110-giac-2.js |
| eqSide | 6415 | 5 | — | 0110-giac-2.js |
| solveExpr | 6420 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6434 | 4 | — | 0110-giac-2.js |
| closeForm | 6438 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6450 | 4 | — | 0110-giac-2.js |
| focusBox | 6457 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6466 | 11 | — | 0110-giac-2.js |
| formEnter | 6480 | 17 | — | 0110-giac-2.js |
| formChanged | 6497 | 67 | — | 0110-giac-2.js |
| revealResult | 6568 | 14 | — | 0110-giac-2.js |
| formInsert | 6583 | 17 | — | 0110-giac-2.js |
| formCalculate | 6600 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6633 | 8 | — | 0110-giac-2.js |
| formRestore | 6641 | 8 | — | 0110-giac-2.js |
| formRemember | 6650 | 19 | — | 0110-giac-2.js |
| keepDraft | 6672 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6677 | 5 | — | 0110-giac-2.js |
| formStep | 6683 | 14 | — | 0110-giac-2.js |
| formClear | 6697 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6708 | 23 | — | 0110-giac-2.js |
| matrixCells | 6732 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6742 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6755 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6772 | 11 | — | 0110-giac-2.js |
| pasteValue | 6785 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6793 | 10 | — | 0110-giac-2.js |
| pastedValues | 6804 | 12 | — | 0110-giac-2.js |
| pasteText | 6818 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6824 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6891 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6900 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6929 | 27 | — | 0110-giac-2.js |
| parseBlock | 6956 | 17 | — | 0110-giac-2.js |
| formPaste | 6973 | 42 | — | 0110-giac-2.js |
| splitTop | 7017 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7028 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7071 | 8 | — | 0110-giac-2.js |
| hasX | 7085 | 1 | — | 0110-giac-2.js |
| r6 | 7086 | 1 | — | 0110-giac-2.js |
| eqVars | 7087 | 4 | — | 0110-giac-2.js |
| formGraphable | 7091 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7111 | 11 | — | 0110-giac-2.js |
| around | 7122 | 1 | — | 0110-giac-2.js |
| pairText | 7123 | 1 | — | 0110-giac-2.js |
| formGraph | 7124 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7208 | 11 | — | 0120-giac-3.js |
| plotSystem | 7220 | 15 | — | 0120-giac-3.js |
| matrixRows | 7246 | 15 | — | 0120-giac-3.js |
| graphRoute | 7261 | 32 | — | 0120-giac-3.js |
| graphOf | 7293 | 23 | — | 0120-giac-3.js |
| graphLabel | 7317 | 2 | — | 0120-giac-3.js |
| plottable | 7324 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7333 | 1 | — | 0120-giac-3.js |
| beforeClose | 7335 | 4 | — | 0120-giac-3.js |
| selectBox | 7341 | 17 | — | 0120-giac-3.js |
| firstPart | 7360 | 5 | — | 0120-giac-3.js |
| referenceParts | 7378 | 1 | — | 0120-giac-3.js |
| referenceText | 7379 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7380 | 1 | — | 0120-giac-3.js |
| lineRefs | 7382 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7383 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7405 | 16 | — | 0120-giac-3.js |
| rowValue | 7451 | 7 | — | 0120-giac-3.js |
| insertText | 7461 | 7 | — | 0120-giac-3.js |
| wrapValue | 7468 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7482 | 7 | — | 0120-giac-3.js |
| roundHowText | 7490 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7496 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7521 | 4 | — | 0120-giac-3.js |
| halfUlp | 7526 | 5 | — | 0120-giac-3.js |
| keptValue | 7538 | 7 | — | 0120-giac-3.js |
| applyUnc | 7547 | 10 | — | 0120-giac-3.js |
| settlePM | 7561 | 1 | — | 0120-giac-3.js |
| settleUnc | 7566 | 21 | — | 0120-giac-3.js |
| pmRight | 7605 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7606 | 1 | — | 0120-giac-3.js |
| lossKind | 7607 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7622 | 1 | — | 0120-giac-3.js |
| lossFound | 7625 | 17 | — | 0120-giac-3.js |
| settleLoss | 7644 | 31 | — | 0120-giac-3.js |
| lossPreview | 7677 | 6 | — | 0120-giac-3.js |
| decParts | 7685 | 6 | — | 0120-giac-3.js |
| sigDigits | 7692 | 1 | — | 0120-giac-3.js |
| roundSig | 7694 | 12 | — | 0120-giac-3.js |
| decAgree | 7707 | 7 | — | 0120-giac-3.js |
| curPrecision | 7715 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7719 | 1 | — | 0120-giac-3.js |
| ansBack | 7735 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7753 | 1 | — | 0120-giac-3.js |
| bigGet | 7759 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7762 | 1 | — | 0120-giac-3.js |
| bigTried | 7763 | 1 | — | 0120-giac-3.js |
| hpGet | 7764 | 1 | — | 0120-giac-3.js |
| selUnc | 7768 | 5 | — | 0120-giac-3.js |
| lineUsable | 7774 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7776 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7780 | 5 | — | 0120-giac-3.js |
| refApprox | 7786 | 12 | — | 0120-giac-3.js |
| refineRefs | 7802 | 31 | — | 0120-giac-3.js |
| askExact | 7839 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7846 | 10 | — | 0120-giac-3.js |
| knowSure | 7858 | 17 | — | 0120-giac-3.js |
| sureRefs | 7876 | 1 | — | 0120-giac-3.js |
| lineAgain | 7882 | 1 | — | 0120-giac-3.js |
| bigExact | 7883 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7925 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7937 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7943 | 4 | — | 0120-giac-3.js |
| insertResult | 7948 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7986 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7995 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7997 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8003 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8004 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8012 | 1 | — | 0120-giac-3.js |
| renderHistory | 8020 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8059 | 4 | — | 0120-giac-3.js |
| drawOlder | 8063 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8078 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8082 | 12 | — | 0120-giac-3.js |
| historyItem | 8095 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8158 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8184 | 16 | — | 0120-giac-3.js |
| oneItems | 8206 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8207 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8208 | 11 | — | 0120-giac-3.js |
| oneLines | 8219 | 14 | — | 0120-giac-3.js |
| edgeFade | 8235 | 6 | — | 0120-giac-3.js |
| fadeSel | 8245 | 1 | — | 0120-giac-3.js |
| fadesIn | 8246 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8259 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8268 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8294 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8345 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8346 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8354 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8388 | 92 | — | 0120-giac-3.js |
| functionOfX | 8483 | 8 | — | 0120-giac-3.js |
| outerParens | 8492 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8511 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8570 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8580 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8590 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8603 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8607 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8619 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8632 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8635 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8655 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8661 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8662 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8669 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8698 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8699 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8703 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8723 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8838 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8885 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9074 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9139 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9171 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9192 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10304 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10316 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10339 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10342 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10346 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10363 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10367 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10368 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10380 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10391 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10453 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10492 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10621 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10663 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10670 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10671 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10684 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10685 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10686 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10692 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10718 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10726 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10792 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10834 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10843 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10852 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10861 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10871 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10885 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10901 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10906 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10918 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10919 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10921 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10924 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10931 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10943 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10944 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10946 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10955 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10958 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10969 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10970 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10987 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11003 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11018 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11032 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11033 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11035 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11082 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11100 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11108 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11129 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11130 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11141 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11154 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11188 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11202 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11356 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11365 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11383 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11392 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11413 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11419 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11440 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11446 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11456 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11471 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11503 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11508 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11547 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11576 | 17 | — | 0150-a-line-of-the.js |
| panel | 11595 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11640 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11707 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11715 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11736 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11741 | 14 | — | 0160-examples.js |
| runStarter | 11755 | 6 | nextOpts | 0160-examples.js |
| useExample | 11905 | 5 | — | 0160-examples.js |
| openExamples | 11910 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11944 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11979 | 7 | — | 0170-catalogs.js |
| catName | 12023 | 1 | — | 0170-catalogs.js |
| openCatalog | 12142 | 73 | — | 0170-catalogs.js |
| catalogRow | 12215 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12248 | 11 | — | 0170-catalogs.js |
| useItem | 12259 | 5 | — | 0170-catalogs.js |
| unitText | 12301 | 5 | — | 0170-catalogs.js |
| loadSugData | 12306 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12313 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12341 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12357 | 15 | — | 0170-catalogs.js |
| unitsIn | 12374 | 14 | — | 0170-catalogs.js |
| unitNote | 12388 | 1 | — | 0170-catalogs.js |
| conversionChips | 12404 | 13 | — | 0170-catalogs.js |
| nameChips | 12419 | 40 | — | 0170-catalogs.js |
| unitCategory | 12460 | 4 | — | 0170-catalogs.js |
| showSuggest | 12464 | 11 | — | 0170-catalogs.js |
| applySuggest | 12476 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12497 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12539 | 62 | — | 0170-catalogs.js |
| argContext | 12606 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12624 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12660 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12688 | 1 | — | 0180-plot.js |
| topParts | 12690 | 12 | — | 0180-plot.js |
| topEquals | 12703 | 9 | — | 0180-plot.js |
| lineItems | 12715 | 28 | — | 0180-plot.js |
| equal2dKey | 12747 | 1 | — | 0180-plot.js |
| equal2dFor | 12748 | 9 | — | 0180-plot.js |
| plotItems | 12757 | 7 | — | 0180-plot.js |
| itemDefines | 12767 | 1 | — | 0180-plot.js |
| boxKind | 12781 | 1 | — | 0180-plot.js |
| tRange | 12783 | 1 | — | 0180-plot.js |
| sampleCurve | 12785 | 27 | — | 0180-plot.js |
| marchCells | 12814 | 48 | — | 0180-plot.js |
| gridAxis | 12862 | 1 | — | 0180-plot.js |
| computeImplicit | 12864 | 50 | — | 0180-plot.js |
| implicitWindow | 12915 | 8 | — | 0180-plot.js |
| shownExpr | 12926 | 1 | — | 0180-plot.js |
| setItems | 12927 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12968 | 1 | — | 0190-sliders.js |
| sliderLetters | 12970 | 13 | — | 0190-sliders.js |
| withSliders | 12984 | 4 | — | 0190-sliders.js |
| sliderOf | 12991 | 9 | — | 0190-sliders.js |
| sliderSet | 13000 | 5 | — | 0190-sliders.js |
| sliderValues | 13005 | 5 | — | 0190-sliders.js |
| sliderShown | 13010 | 1 | — | 0190-sliders.js |
| sliderBox | 13013 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13139 | 22 | — | 0190-sliders.js |
| sliderGif | 13163 | 39 | — | 0190-sliders.js |
| frameWithBand | 13203 | 12 | — | 0190-sliders.js |
| closedCurve | 13217 | 6 | — | 0190-sliders.js |
| selfCrossings | 13229 | 35 | — | 0190-sliders.js |
| crossesItself | 13264 | 38 | — | 0190-sliders.js |
| overlapShare | 13305 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13341 | 1 | — | 0190-sliders.js |
| curveValue | 13342 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13358 | 23 | — | 0190-sliders.js |
| computeCurves | 13381 | 12 | — | 0190-sliders.js |
| curvesBox | 13394 | 8 | — | 0190-sliders.js |
| drawCurves | 13402 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13422 | 10 | — | 0190-sliders.js |
| openPlot | 13432 | 200 | — | 0190-sliders.js |
| openPlotWith | 13640 | 30 | — | 0190-sliders.js |
| askEngine | 13676 | 4 | — | 0190-sliders.js |
| numValue | 13684 | 4 | — | 0190-sliders.js |
| exactText | 13689 | 4 | — | 0190-sliders.js |
| withoutC | 13696 | 8 | — | 0190-sliders.js |
| applyPending | 13705 | 45 | — | 0190-sliders.js |
| compute | 13750 | 98 | — | 0190-sliders.js |
| autoView | 13848 | 50 | — | 0190-sliders.js |
| ctlRoom | 13899 | 4 | — | 0190-sliders.js |
| withoutRoom | 13904 | 5 | — | 0190-sliders.js |
| gifRoom | 13910 | 5 | — | 0190-sliders.js |
| niceStep | 13915 | 6 | — | 0190-sliders.js |
| engineNum | 13922 | 3 | — | 0190-sliders.js |
| fmt | 13926 | 7 | — | 0190-sliders.js |
| gridValues | 13935 | 8 | — | 0190-sliders.js |
| viewOk | 13944 | 4 | — | 0190-sliders.js |
| draw | 13948 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14059 | 27 | — | 0190-sliders.js |
| shortValue | 14088 | 10 | — | 0190-sliders.js |
| zoom | 14098 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14129 | 134 | — | 0190-sliders.js |
| showPoint | 14263 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14289 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14337 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14338 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14343 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14359 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14363 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14364 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14379 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14408 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14418 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14439 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14491 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14495 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14496 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14498 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14502 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14513 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14524 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14535 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14560 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14575 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14596 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14603 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14610 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14629 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14647 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14649 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14662 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14689 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14691 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14696 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14709 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14717 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14719 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14738 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14761 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14767 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14775 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14794 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14825 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14837 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14850 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14852 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14857 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14863 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14864 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14866 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14867 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14874 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14892 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14919 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14987 | 56 | — | 0230-area.js |
| syncAreaBox | 15044 | 8 | — | 0230-area.js |
| setAreaOpen | 15054 | 11 | — | 0230-area.js |
| revToggled | 15067 | 11 | — | 0230-area.js |
| revFailed | 15086 | 6 | — | 0230-area.js |
| revLit | 15092 | 1 | — | 0230-area.js |
| revTo3d | 15093 | 25 | — | 0230-area.js |
| revHint | 15120 | 13 | — | 0230-area.js |
| revReady | 15135 | 7 | — | 0230-area.js |
| buildShapes | 15146 | 27 | — | 0230-area.js |
| buildShapes2d | 15173 | 1 | — | 0230-area.js |
| drawShape2d | 15176 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15187 | 19 | — | 0230-area.js |
| areaG | 15206 | 1 | — | 0230-area.js |
| areaTyped | 15210 | 1 | — | 0230-area.js |
| areaPairChanged | 15211 | 67 | — | 0230-area.js |
| areaEdgeMoved | 15281 | 16 | — | 0230-area.js |
| findCrossings | 15301 | 34 | — | 0230-area.js |
| crossingsOver | 15338 | 12 | — | 0230-area.js |
| niceNumber | 15352 | 14 | — | 0230-area.js |
| short | 15366 | 1 | — | 0230-area.js |
| numberPart | 15368 | 4 | — | 0230-area.js |
| splitRoots | 15373 | 8 | — | 0230-area.js |
| computeArea | 15384 | 10 | — | 0230-area.js |
| areaKey | 15395 | 4 | — | 0230-area.js |
| showAreaMode | 15399 | 7 | — | 0230-area.js |
| setAreaMode | 15406 | 11 | — | 0230-area.js |
| revealArea | 15418 | 9 | — | 0230-area.js |
| computeAreaOnly | 15428 | 75 | — | 0230-area.js |
| seriesY | 15505 | 11 | — | 0230-area.js |
| drawArea | 15516 | 88 | — | 0230-area.js |
| fmtK | 15605 | 5 | — | 0230-area.js |
| revState | 15611 | 4 | — | 0230-area.js |
| revUndoable | 15615 | 12 | — | 0230-area.js |
| revRestore | 15627 | 7 | — | 0230-area.js |
| revOpen | 15635 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15654 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15655 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15657 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15662 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15674 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15677 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15691 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15725 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15732 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15740 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15760 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15770 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15774 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15829 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15831 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15969 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15996 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16077 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16221 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16253 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16266 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16282 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16283 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16285 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16297 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16310 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16317 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16321 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16332 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16538 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16555 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16721 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16739 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16742 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16766 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16786 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16793 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16818 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16831 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16897 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17011 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17046 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17059 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17089 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17111 | 1 | — | 0260-volume.js |
| shapeTo3d | 17113 | 7 | — | 0260-volume.js |
| buildVolume3d | 17120 | 143 | — | 0260-volume.js |
| volumeAuto | 17265 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17277 | 6 | — | 0260-volume.js |
| drawSphere | 17285 | 25 | — | 0260-volume.js |
| clearVolume | 17311 | 8 | — | 0260-volume.js |
| setVolumeShade | 17321 | 15 | — | 0260-volume.js |
| solidNow | 17344 | 7 | — | 0260-volume.js |
| showSolidValues | 17351 | 17 | — | 0260-volume.js |
| solidRefresh | 17369 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17374 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17381 | 30 | — | 0260-volume.js |
| volumeSetup | 17412 | 10 | — | 0260-volume.js |
| realRegion | 17432 | 10 | — | 0260-volume.js |
| findRealRegion | 17442 | 58 | — | 0260-volume.js |
| signChanges | 17501 | 9 | — | 0260-volume.js |
| polar | 17510 | 1 | — | 0260-volume.js |
| regionExpr | 17513 | 6 | — | 0260-volume.js |
| regionNumeric | 17521 | 10 | — | 0260-volume.js |
| regionDigits | 17532 | 1 | — | 0260-volume.js |
| regionExact | 17538 | 1 | — | 0260-volume.js |
| regionIntegral | 17541 | 9 | — | 0260-volume.js |
| aboutValue | 17551 | 1 | — | 0260-volume.js |
| computeVolume | 17554 | 32 | — | 0260-volume.js |
| encOffer | 17589 | 9 | — | 0260-volume.js |
| computeSurface | 17600 | 64 | — | 0260-volume.js |
| encD | 17687 | 1 | — | 0260-volume.js |
| encGrid | 17689 | 5 | — | 0260-volume.js |
| encParts | 17695 | 22 | — | 0260-volume.js |
| encEdge | 17719 | 14 | — | 0260-volume.js |
| nearSimples | 17734 | 12 | — | 0260-volume.js |
| nearSimple | 17746 | 1 | — | 0260-volume.js |
| shiftSq | 17748 | 1 | — | 0260-volume.js |
| encValues | 17750 | 1 | — | 0260-volume.js |
| encRound | 17752 | 39 | — | 0260-volume.js |
| encRect | 17793 | 33 | — | 0260-volume.js |
| encSum | 17828 | 28 | — | 0260-volume.js |
| encNumeric | 17858 | 6 | — | 0260-volume.js |
| encText | 17865 | 12 | — | 0260-volume.js |
| encExpr | 17879 | 13 | — | 0260-volume.js |
| encIntegral | 17894 | 20 | — | 0260-volume.js |
| encRegion | 17917 | 34 | — | 0260-volume.js |
| computeEnclosed | 17952 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18042 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18043 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18056 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18068 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18089 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18091 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18190 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18262 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18279 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18279 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18281 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18288 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18303 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18311 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18317 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18351 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18361 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18373 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18457 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18463 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18472 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18545 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18547 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18556 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18581 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18612 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18678 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18698 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18711 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18722 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18723 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18729 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18779 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18780 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18786 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18810 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18819 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18850 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18857 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18860 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18867 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18885 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18889 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18913 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18920 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18925 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18926 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19110 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19123 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19173 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19181 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19197 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19231 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19249 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19250 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19257 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19263 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19275 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19280 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19295 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19314 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19335 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19385 | 10 | — | 0290-3d-plot-1.js |
| labText | 19396 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19399 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19400 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19411 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19426 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19431 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19450 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19465 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19494 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19496 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19498 | 1 | — | 0290-3d-plot-1.js |
| digits | 19500 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19510 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19514 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19521 | 29 | — | 0290-3d-plot-1.js |
| digText | 19551 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19560 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19562 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19564 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19568 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19580 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19660 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19669 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19685 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19692 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19865 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19892 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19921 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19942 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19954 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19967 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19980 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20040 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20043 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20072 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20150 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20181 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20223 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20269 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20276 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20282 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20291 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20296 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20302 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20303 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20304 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20308 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20309 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20310 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20318 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20370 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20394 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20451 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20481 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20512 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20536 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20543 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20598 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20605 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20816 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20835 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20878 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20881 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20882 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20884 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20888 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20894 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21009 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21058 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21078 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21213 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21226 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21283 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21404 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21569 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21612 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21812 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21833 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21835 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21846 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21865 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21896 | 1 | — | 0310-3d-plot-3.js |
| pp | 21898 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21901 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21908 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21918 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21925 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21963 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22003 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22011 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22018 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22048 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22050 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22057 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22074 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22088 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22163 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22278 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22348 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22377 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22430 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22455 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22514 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22526 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22778 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22782 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23565 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23578 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23599 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23630 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23850 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23851 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23853 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23862 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23863 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23865 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23868 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23869 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23875 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23886 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23887 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23900 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23933 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23947 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23967 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23990 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24014 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24035 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24050 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24070 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24095 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24105 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24128 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24141 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24167 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24697 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24703 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24705 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24724 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24782 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24786 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24792 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24800 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24812 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25015 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25018 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25021 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25022 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25023 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25049 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25056 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25068 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25077 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25097 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25120 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25126 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25130 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25149 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25187 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25231 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25265 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25267 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25268 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25274 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25276 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25288 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25301 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25313 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25324 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25343 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25356 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25378 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25385 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25397 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25402 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25447 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25475 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25490 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25527 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25595 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25808 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25833 | 14 | — | 0380-user-definitions.js |
| noteNames | 25848 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25864 | 26 | — | 0380-user-definitions.js |
| renameDef | 25894 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25903 | 1 | — | 0380-user-definitions.js |
| openDefs | 25904 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26051 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26059 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26078 | 9 | — | 0390-exchange-rates.js |
| openRates | 26087 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26121 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26131 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26132 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26141 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26152 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26162 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26206 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26227 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26239 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26252 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26265 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26266 | 28 | — | 0400-history-search-selection.js |
| selKey | 26299 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26300 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26324 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26349 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26357 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26385 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26393 | 12 | — | 0400-history-search-selection.js |
| selMore | 26405 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26478 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26483 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26495 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26496 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26512 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26521 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26546 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26571 | 12 | — | 0410-memory-keys.js |
| showMemory | 26583 | 6 | — | 0410-memory-keys.js |
| memOp | 26595 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26612 | 3 | — | 0410-memory-keys.js |
| memAdd | 26615 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26665 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26682 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26692 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26698 | 5 | — | 0420-what-is-new.js |
| closeNews | 26705 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26706 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26751 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26774 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26775 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26778 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26789 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26791 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26820 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26830 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26835 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26844 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26894 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26896 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26912 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26921 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26930 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26948 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26970 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26988 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26997 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27014 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27017 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27023 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27032 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27042 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27053 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27077 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27098 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27099 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27113 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27119 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27125 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27140 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27244 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27251 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27279 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27285 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27294 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27301 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27310 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27315 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27320 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27321 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27322 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27331 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27336 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27347 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27354 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27378 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27381 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27398 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27429 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27436 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27439 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27442 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27446 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27457 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27476 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27695 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27713 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27715 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27723 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27726 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27735 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27742 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27749 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27777 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27778 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27782 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27794 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27808 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27870 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27903 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27992 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28005 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28038 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28101 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28103 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28139 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28146 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28148 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28149 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28151 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28151 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28152 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28154 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28156 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28157 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28160 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28164 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28164 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28166 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28167 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28170 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28172 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28185 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28191 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28194 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28195 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28199 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28260 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28270 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28280 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28383 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28458 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28508 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28581 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28621 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28626 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28632 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28690 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28697 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28699 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28719 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28720 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28721 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28723 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28726 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28727 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28773 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28788 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28792 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28798 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28804 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28850 | 1 | — | 0450-conversion.js |
| fuelFrom | 28851 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28854 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28873 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28875 | 5 | — | 0460-statistics-1.js |
| statNum | 28881 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28896 | 5 | — | 0460-statistics-1.js |
| statVal | 28905 | 4 | — | 0460-statistics-1.js |
| statPlain | 28917 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28928 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28940 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28952 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28965 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28972 | 4 | — | 0460-statistics-1.js |
| statMedian | 28982 | 1 | — | 0460-statistics-1.js |
| statSum | 28986 | 5 | — | 0460-statistics-1.js |
| statOne | 28992 | 17 | — | 0460-statistics-1.js |
| allSame | 29012 | 1 | — | 0460-statistics-1.js |
| statLine | 29015 | 17 | — | 0460-statistics-1.js |
| statR2 | 29034 | 10 | — | 0460-statistics-1.js |
| statModels | 29045 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29164 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29174 | 14 | — | 0460-statistics-1.js |
| slipKey | 29216 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29218 | 155 | — | 0460-statistics-1.js |
| importDecode | 29388 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29405 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29426 | 7 | — | 0460-statistics-1.js |
| importParse | 29434 | 33 | — | 0460-statistics-1.js |
| importFailText | 29467 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29478 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29493 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29568 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29592 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29598 | 2 | — | 0460-statistics-1.js |
| noteWord | 29602 | 1 | — | 0460-statistics-1.js |
| noteUses | 29604 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29618 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30294 | 9 | — | 0460-statistics-1.js |
| DISTS | 30304 | 7 | — | 0460-statistics-1.js |
| distCheck | 30313 | 7 | — | 0460-statistics-1.js |
| distPdf | 30321 | 14 | — | 0460-statistics-1.js |
| distMoments | 30356 | 7 | — | 0470-statistics-2.js |
| distRange | 30363 | 8 | — | 0470-statistics-2.js |
| distExpr | 30377 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30394 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30437 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30465 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30481 | 8 | — | 0470-statistics-2.js |
| tickNum | 30489 | 1 | — | 0470-statistics-2.js |
| binStep | 30493 | 10 | — | 0470-statistics-2.js |
| statPoly | 30504 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30525 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30527 | 1 | — | 0470-statistics-2.js |
| statsNow | 30533 | 1 | — | 0470-statistics-2.js |
| statsWith | 30540 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30552 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30575 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30589 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31327 | 176 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31709 | 1 | — | 0480-tools-1.js |
| toolMatches | 31710 | 6 | — | 0480-tools-1.js |
| toolTexts | 31721 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31734 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31743 | 4 | — | 0480-tools-1.js |
| toolMoment | 31752 | 1 | — | 0480-tools-1.js |
| toolCopy | 31753 | 1 | — | 0480-tools-1.js |
| toolKeep | 31754 | 1 | — | 0480-tools-1.js |
| toolMemo | 31756 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31757 | 1 | — | 0480-tools-1.js |
| itApi | 31758 | 8 | — | 0480-tools-1.js |
| loadCAD | 31767 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31773 | 4 | — | 0480-tools-1.js |
| cadApi | 31777 | 12 | — | 0480-tools-1.js |
| openCAD | 31789 | 4 | — | 0480-tools-1.js |
| pickCad | 31795 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31820 | 8 | — | 0480-tools-1.js |
| cadArrived | 31828 | 26 | — | 0480-tools-1.js |
| loadAR | 31855 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31858 | 4 | — | 0480-tools-1.js |
| arApi | 31864 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31871 | 3 | — | 0480-tools-1.js |
| loadTech | 31877 | 4 | — | 0480-tools-1.js |
| jsonOf | 31881 | 1 | — | 0480-tools-1.js |
| techApi | 31882 | 23 | — | 0480-tools-1.js |
| openTech | 31905 | 3 | — | 0480-tools-1.js |
| addToolLine | 31910 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31924 | 1 | — | 0480-tools-1.js |
| itKindOf | 31929 | 15 | — | 0480-tools-1.js |
| itWork | 31944 | 4 | — | 0480-tools-1.js |
| itPreview | 31949 | 8 | — | 0480-tools-1.js |
| itCommit | 31958 | 8 | — | 0480-tools-1.js |
| updateItBand | 31969 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31985 | 3 | — | 0480-tools-1.js |
| useTool | 31988 | 11 | — | 0480-tools-1.js |
| toolRow | 31999 | 5 | — | 0480-tools-1.js |
| openTools | 32004 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32070 | 2 | — | 0480-tools-1.js |
| PV | 32073 | 23 | — | 0480-tools-1.js |
| PHYS | 32098 | 144 | — | 0480-tools-1.js |
| sigDigits | 32243 | 8 | — | 0480-tools-1.js |
| sigRound | 32253 | 13 | — | 0480-tools-1.js |
| unitShow | 32267 | 1 | — | 0480-tools-1.js |
| supNum | 32268 | 1 | — | 0480-tools-1.js |
| unitDim | 32271 | 8 | — | 0480-tools-1.js |
| physValue | 32281 | 11 | — | 0480-tools-1.js |
| physParse | 32293 | 6 | — | 0480-tools-1.js |
| physSolve | 32300 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32340 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32541 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32542 | 1 | — | 0480-tools-1.js |
| prRng | 32545 | 5 | — | 0480-tools-1.js |
| prGcd | 32550 | 1 | — | 0480-tools-1.js |
| prQ | 32551 | 1 | — | 0480-tools-1.js |
| prQtext | 32552 | 1 | — | 0480-tools-1.js |
| prPoly | 32555 | 9 | — | 0480-tools-1.js |
| prMake | 32565 | 75 | — | 0480-tools-1.js |
| prSteps | 32641 | 1 | — | 0480-tools-1.js |
| prAsk | 32642 | 6 | — | 0480-tools-1.js |
| prAnswer | 32649 | 8 | — | 0480-tools-1.js |
| prParts | 32658 | 7 | — | 0480-tools-1.js |
| prJudge | 32666 | 23 | — | 0480-tools-1.js |
| prHint | 32690 | 11 | — | 0480-tools-1.js |
| prRedo | 32701 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32702 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32703 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32707 | 2 | — | 0480-tools-1.js |
| prIsIT | 32709 | 1 | — | 0480-tools-1.js |
| prSub | 32710 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32711 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32712 | 76 | — | 0480-tools-1.js |
| prAskIT | 32788 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32814 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32826 | 18 | — | 0480-tools-1.js |
| prHintIT | 32845 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32873 | 32 | — | 0480-tools-1.js |
| itGoName | 33021 | 6 | — | 0490-tools-2.js |
| itGo | 33027 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33032 | 23 | — | 0490-tools-2.js |
| openITIndex | 33055 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33069 | 13 | — | 0490-tools-2.js |
| prPrint | 33082 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33092 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33202 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33286 | 1 | — | 0490-tools-2.js |
| cardOf | 33295 | 1 | — | 0490-tools-2.js |
| levelName | 33296 | 1 | — | 0490-tools-2.js |
| openLearn | 33297 | 30 | — | 0490-tools-2.js |
| cardGraph | 33328 | 34 | — | 0490-tools-2.js |
| cardExample | 33366 | 18 | — | 0490-tools-2.js |
| cardSection | 33384 | 1 | — | 0490-tools-2.js |
| symLearned | 33401 | 1 | — | 0490-tools-2.js |
| symDictInto | 33402 | 26 | — | 0490-tools-2.js |
| symExample | 33432 | 7 | — | 0490-tools-2.js |
| symSlider | 33440 | 25 | — | 0490-tools-2.js |
| openSymCard | 33466 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33493 | 33 | — | 0490-tools-2.js |
| openCard | 33527 | 34 | — | 0490-tools-2.js |
| autoArgs | 33562 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33572 | 27 | — | 0490-tools-2.js |
| keyWhere | 33603 | 8 | — | 0490-tools-2.js |
| howShown | 33611 | 1 | — | 0490-tools-2.js |
| howGo | 33612 | 1 | — | 0490-tools-2.js |
| howRow | 33613 | 9 | — | 0490-tools-2.js |
| cardForLine | 33623 | 24 | — | 0490-tools-2.js |
| cardKeys | 33648 | 1 | — | 0490-tools-2.js |
| cardHow | 33653 | 7 | — | 0490-tools-2.js |
| lsE | 33661 | 1 | — | 0490-tools-2.js |
| lsS | 33662 | 1 | — | 0490-tools-2.js |
| lessonFill | 33673 | 10 | — | 0490-tools-2.js |
| prHow | 33684 | 1 | — | 0490-tools-2.js |
| unitSheet | 33687 | 10 | — | 0490-tools-2.js |
| newestLine | 33700 | 1 | — | 0490-tools-2.js |
| openToolId | 33701 | 1 | — | 0490-tools-2.js |
| open3dTry | 33702 | 7 | — | 0490-tools-2.js |
| needLine | 33709 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33710 | 36 | — | 0490-tools-2.js |
| openAppCard | 33746 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33765 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33770 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33778 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33790 | 8 | — | 0500-lists.js |
| openLists | 33798 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33808 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33874 | 2 | — | 0510-result-actions.js |
| copyActs | 33876 | 1 | — | 0510-result-actions.js |
| valueSheet | 33877 | 6 | — | 0510-result-actions.js |
| resultSheet | 33891 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33904 | 7 | — | 0510-result-actions.js |
| keepResult | 33918 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34091 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34296 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34333 | 10 | — | 0520-settings.js |
| fitBar | 34349 | 8 | — | 0520-settings.js |
| fitEntry | 34367 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34383 | 10 | — | 0520-settings.js |
| precisionSheet | 34394 | 14 | — | 0520-settings.js |
| cycle | 34408 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34434 | 5 | — | 0530-about.js |
| shareApp | 34440 | 6 | — | 0530-about.js |
| sendFeedback | 34448 | 9 | — | 0530-about.js |
| openAbout | 34457 | 51 | — | 0530-about.js |
| loadLicenses | 34509 | 10 | — | 0530-about.js |
| openLicenses | 34519 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34549 | 1 | — | 0540-pro.js |
| proPrompt | 34555 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34592 | 5 | — | 0540-pro.js |
| openTerms | 34600 | 1 | — | 0540-pro.js |
| cautionLine | 34606 | 4 | — | 0540-pro.js |
| joinSentences | 34611 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34616 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34628 | 1 | — | 0540-pro.js |
| PRO_LINE | 34630 | 24 | — | 0540-pro.js |
| PRO_INFO | 34655 | 32 | — | 0540-pro.js |
| proFeatures | 34691 | 7 | — | 0540-pro.js |
| proIco | 34721 | 6 | — | 0540-pro.js |
| freeFeatures | 34728 | 6 | — | 0540-pro.js |
| openPro | 34734 | 7 | — | 0540-pro.js |
| proStrip | 34745 | 18 | — | 0540-pro.js |
| fillPro | 34763 | 78 | — | 0540-pro.js |
| buyPro | 34841 | 4 | — | 0540-pro.js |
| restorePro | 34845 | 5 | — | 0540-pro.js |
| proChanged | 34851 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34867 | 30 | — | 0550-export.js |
| plainNumber | 34902 | 4 | — | 0550-export.js |
| clearHistImport | 34914 | 4 | histImport | 0550-export.js |
| importHistory | 34918 | 6 | histImport | 0550-export.js |
| csvContext | 34939 | 6 | — | 0550-export.js |
| readContext | 34945 | 13 | — | 0550-export.js |
| mapSnapshot | 34958 | 1 | — | 0550-export.js |
| fitFormOk | 34963 | 1 | — | 0550-export.js |
| histArith | 34969 | 28 | — | 0550-export.js |
| histValueOk | 34997 | 1 | — | 0550-export.js |
| histDec | 35005 | 1 | — | 0550-export.js |
| histKindCell | 35013 | 1 | — | 0550-export.js |
| histValueCell | 35020 | 1 | — | 0550-export.js |
| histSolFits | 35023 | 9 | — | 0550-export.js |
| histValueFits | 35035 | 21 | — | 0550-export.js |
| histToolFromFile | 35060 | 15 | — | 0550-export.js |
| histKeyExpr | 35076 | 1 | — | 0550-export.js |
| histFromComma | 35078 | 7 | — | 0550-export.js |
| histFromFile | 35089 | 6 | — | 0550-export.js |
| histExprFromFile | 35098 | 4 | — | 0550-export.js |
| histMinute | 35104 | 1 | — | 0550-export.js |
| histFileSame | 35117 | 23 | — | 0550-export.js |
| histAnswerKey | 35143 | 6 | — | 0550-export.js |
| histSameLine | 35152 | 2 | — | 0550-export.js |
| renumberRead | 35158 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35173 | 6 | — | 0550-export.js |
| parseHistoryFile | 35180 | 91 | — | 0550-export.js |
| histCsvKey | 35296 | 1 | — | 0550-export.js |
| readHistoryFile | 35305 | 85 | histPinned | 0550-export.js |
| historyFileText | 35394 | 1 | — | 0550-export.js |
| exportHistory | 35397 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35428 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35433 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35441 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35451 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35457 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35466 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35484 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35514 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35537 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35544 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35579 | 7 | — | 0570-back-pause.js |
| resetKeys | 35590 | 5 | — | 0570-back-pause.js |
| resetSheet | 35595 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35620 | 12 | — | 0570-back-pause.js |
| undoReady | 35634 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35638 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35640 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35643 | 7 | — | 0570-back-pause.js |
| resetAll | 35650 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35680 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35689 | 23 | — | 0570-back-pause.js |
| defsOf | 35712 | 1 | — | 0570-back-pause.js |
| namesGone | 35714 | 10 | — | 0570-back-pause.js |
| putBackLater | 35727 | 7 | — | 0570-back-pause.js |
| lostSheet | 35736 | 10 | — | 0570-back-pause.js |
| resetUndo | 35746 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35807 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35816 | 4 | — | 0570-back-pause.js |
| plainObj | 35820 | 1 | — | 0570-back-pause.js |
| keptInner | 35822 | 1 | — | 0570-back-pause.js |
| nameOk | 35824 | 1 | — | 0570-back-pause.js |
| textOk | 35825 | 1 | — | 0570-back-pause.js |
| defVarOk | 35826 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35827 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35830 | 2 | — | 0570-back-pause.js |
| backupValue | 35833 | 56 | — | 0570-back-pause.js |
| backupCheck | 35892 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35941 | 4 | — | 0570-back-pause.js |
| utf8Size | 35966 | 10 | — | 0570-back-pause.js |
| megabytes | 35976 | 1 | — | 0570-back-pause.js |
| groupedInt | 35977 | 1 | — | 0570-back-pause.js |
| backupOver | 35979 | 35 | — | 0570-back-pause.js |
| backupData | 36015 | 24 | — | 0570-back-pause.js |
| backupExport | 36039 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36076 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36090 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36108 | 13 | — | 0570-back-pause.js |
| backupArrived | 36122 | 7 | — | 0570-back-pause.js |
| backupSheet | 36130 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36160 | 1 | — | 0570-back-pause.js |
| defineEach | 36162 | 12 | — | 0570-back-pause.js |
| backupApply | 36174 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36225 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36226 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36259 | 3 | — | 0580-boot.js |
| activeSkin | 36262 | 1 | — | 0580-boot.js |
| skinFace | 36264 | 6 | — | 0580-boot.js |
| openSettingAt | 36271 | 8 | — | 0580-boot.js |
| openThemes | 36280 | 5 | — | 0580-boot.js |
| closeSkinTip | 36290 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36291 | 21 | skinTip | 0580-boot.js |
| tellBars | 36315 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36325 | 7 | — | 0580-boot.js |
| addKeyHint | 36333 | 4 | — | 0580-boot.js |
| syncKeyHints | 36337 | 6 | — | 0580-boot.js |
| fitKeyHints | 36345 | 13 | — | 0580-boot.js |
| applyTheme | 36359 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36390 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36414 | 20 | — | 0580-boot.js |
| chooseLanguage | 36437 | 5 | — | 0580-boot.js |
| langAutoLabel | 36443 | 5 | — | 0580-boot.js |
| langAutoNote | 36448 | 1 | — | 0580-boot.js |
| setLanguage | 36449 | 25 | — | 0580-boot.js |
| boot | 36498 | 28 | — | 0580-boot.js |
| startupMark | 36531 | 8 | — | 0580-boot.js |
| startEngine | 36539 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
