# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,712、ページの関数の一番上の関数 1,564、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22126 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29847 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28908 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23499 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21870 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4955 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26768 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24916 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15703 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33273 | 202 | settings | 0520-settings.js |
| liquidPaint | 20956 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24136 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8547 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPlot | 12916 | 189 | sliders (1.15.0) | 0190-sliders.js |
| openPhysicsTool | 31551 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19950 | 177 | 3D plot | 0300-3d-plot-2.js |
| build3d | 18284 | 176 | 3D plot | 0290-3d-plot-1.js |
| compute3d | 19043 | 164 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15926 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20748 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30581 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28514 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25221 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31309 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16490 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10757 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15450 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15205 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13573 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20422 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10905 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1428 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2418 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26998 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1326 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10280 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1435 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1924 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2159 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25394 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7704 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2383 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25522 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28787 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1432 | 45 | 2 | keepLine, releaseKept |
| histSel | 1408 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1437 | 7 | 2 | liveCell, liveCellOff |
| page | 1719 | 7 | 2 | setPage, settingsChanged |
| sugData | 11782 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35340 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1408 | 4 | 2 | closeNews, showNews |
| memory | 1410 | 4 | 2 | memAdd, memOp |
| fromBand | 1438 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 461 | 3 | 2 | ansAgain, ansBack |
| committing | 4932 | 3 | 2 | commit, commitWork |
| stopping | 4932 | 3 | 2 | commit, commitWork |
| skinTip | 35405 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1408 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1437 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1508 | 2 | 2 | autoFold, foldKeys |
| refitT | 610 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 674 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1408 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1436 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4932 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11244 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11782 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11782 | 1 | 2 | keepLine, updateSuggest |
| histImport | 34069 | 1 | 2 | clearHistImport, importHistory |
| S | 642 | 79 | 1 | openSettings |
| NF | 713 | 46 | 1 | applyNumFmt |
| commaMode | 713 | 36 | 1 | applyNumFmt |
| engineReady | 2986 | 11 | 1 | startEngine |
| ansNos | 1343 | 8 | 1 | setAnsNos |
| PRO | 919 | 6 | 1 | proChanged |
| keysFolded | 1968 | 6 | 1 | foldKeys |
| dualKeys | 1924 | 5 | 1 | applyDualKeys |
| histTouching | 1451 | 4 | 1 | histTouchEnd |
| rpnKeys | 1877 | 4 | 1 | buildKeypad |
| digitsSeen | 26213 | 4 | 1 | digitsMark |
| histReveal | 1441 | 3 | 1 | revealHistLine |
| pinch | 1568 | 3 | 1 | bindPinch |
| olderJob | 7704 | 3 | 1 | renderHistory |
| engineName | 33576 | 3 | 1 | startEngine |
| toastTimer | 302 | 2 | 1 | toast |
| ansFromPage | 471 | 2 | 1 | setAnsFromPage |
| liveRes | 1436 | 2 | 1 | showPreview |
| progEl | 2096 | 2 | 1 | progBand |
| previewTimer | 2986 | 2 | 1 | exprChanged |
| busyTimer | 4932 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 287 | 1 | — | 0020-helpers.js |
| trf | 290 | 1 | — | 0020-helpers.js |
| debounce | 295 | 1 | — | 0020-helpers.js |
| vibrate | 296 | 1 | — | 0020-helpers.js |
| own | 300 | 1 | — | 0020-helpers.js |
| toast | 305 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 318 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 323 | 4 | — | 0020-helpers.js |
| copyText | 329 | 4 | — | 0020-helpers.js |
| openUrl | 333 | 4 | — | 0020-helpers.js |
| manualLang | 347 | 1 | — | 0020-helpers.js |
| manualUrl | 348 | 1 | — | 0020-helpers.js |
| manualPdf | 349 | 1 | — | 0020-helpers.js |
| loadManual | 350 | 11 | — | 0020-helpers.js |
| openManualWeb | 362 | 4 | — | 0020-helpers.js |
| openManual | 367 | 13 | — | 0020-helpers.js |
| renderManual | 380 | 32 | — | 0020-helpers.js |
| manualGo | 412 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 477 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 588 | 1 | — | 0040-settings.js |
| clampText | 589 | 1 | — | 0040-settings.js |
| textFactor | 590 | 1 | — | 0040-settings.js |
| textScale | 591 | 1 | — | 0040-settings.js |
| histScale | 592 | 1 | — | 0040-settings.js |
| wrapMode | 600 | 1 | — | 0040-settings.js |
| wrapChars | 601 | 1 | — | 0040-settings.js |
| applyWrap | 602 | 5 | — | 0040-settings.js |
| applyTextSize | 611 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 627 | 5 | refitT | 0040-settings.js |
| setTextFactor | 634 | 8 | — | 0040-settings.js |
| saveSettings | 675 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 695 | 4 | — | 0050-number-format.js |
| localeFormat | 702 | 11 | — | 0050-number-format.js |
| groupLike | 720 | 14 | — | 0050-number-format.js |
| applyNumFmt | 735 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 754 | 13 | — | 0050-number-format.js |
| isDigit | 767 | 1 | — | 0050-number-format.js |
| ungroupDots | 773 | 4 | — | 0050-number-format.js |
| toInternal | 777 | 10 | — | 0050-number-format.js |
| toDisplay | 788 | 8 | — | 0050-number-format.js |
| mathSource | 799 | 13 | — | 0050-number-format.js |
| commaMath | 813 | 17 | — | 0050-number-format.js |
| decSign | 831 | 1 | — | 0050-number-format.js |
| digitSpaces | 843 | 20 | — | 0050-number-format.js |
| groupedRun | 866 | 11 | — | 0050-number-format.js |
| formatProblem | 878 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 920 | 8 | — | 0060-pro.js |
| proOffered | 928 | 1 | — | 0060-pro.js |
| hasPro | 929 | 1 | — | 0060-pro.js |
| proGate | 1000 | 6 | — | 0060-pro.js |
| maxPrecision | 1006 | 1 | — | 0060-pro.js |
| try3dLeft | 1016 | 4 | — | 0060-pro.js |
| can3d | 1020 | 1 | — | 0060-pro.js |
| may3d | 1022 | 1 | — | 0060-pro.js |
| open3dOk | 1024 | 6 | — | 0060-pro.js |
| startTry3d | 1030 | 6 | — | 0060-pro.js |
| endTry3d | 1037 | 7 | — | 0060-pro.js |
| showTry3d | 1044 | 1 | — | 0060-pro.js |
| trycadLeft | 1049 | 1 | — | 0060-pro.js |
| trycadMark | 1053 | 1 | — | 0060-pro.js |
| trycadWasOn | 1054 | 1 | — | 0060-pro.js |
| cadOk | 1055 | 12 | — | 0060-pro.js |
| endTrycad | 1067 | 6 | — | 0060-pro.js |
| left3d | 1075 | 6 | — | 0060-pro.js |
| reviewApi | 1105 | 4 | — | 0060-pro.js |
| reviewRec | 1109 | 1 | — | 0060-pro.js |
| installTime | 1117 | 6 | — | 0060-pro.js |
| reviewWhy | 1124 | 17 | — | 0060-pro.js |
| reviewMoment | 1142 | 6 | — | 0060-pro.js |
| askReview | 1148 | 6 | — | 0060-pro.js |
| reviewNote | 1154 | 1 | — | 0060-pro.js |
| noteUse | 1160 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1165 | 8 | — | 0060-pro.js |
| reviewDone | 1174 | 7 | — | 0060-pro.js |
| decimalsOnly | 1188 | 1 | — | 0060-pro.js |
| optsFor | 1189 | 4 | — | 0060-pro.js |
| addNotes | 1196 | 4 | — | 0060-pro.js |
| exactBeside | 1203 | 4 | — | 0060-pro.js |
| plainerForms | 1207 | 16 | — | 0060-pro.js |
| engineOpts | 1223 | 7 | — | 0060-pro.js |
| timeLimit | 1233 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1251 | 14 | — | 0070-history.js |
| histLineCheck | 1291 | 16 | — | 0070-history.js |
| validAnsNo | 1307 | 1 | — | 0070-history.js |
| histNoOf | 1325 | 1 | — | 0070-history.js |
| numberLines | 1328 | 6 | histNo | 0070-history.js |
| ansSkip | 1342 | 1 | — | 0070-history.js |
| setAnsNos | 1351 | 4 | ansNos | 0070-history.js |
| ansOf | 1357 | 13 | — | 0070-history.js |
| ansFollowHistory | 1372 | 12 | — | 0070-history.js |
| ansNowIndex | 1385 | 6 | — | 0070-history.js |
| saveHistoryNow | 1398 | 1 | — | 0070-history.js |
| trimHistory | 1401 | 6 | — | 0070-history.js |
| clip | 1413 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1462 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1468 | 1 | — | 0080-elements-1.js |
| histUser | 1469 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1470 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1496 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1511 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1522 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1544 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1550 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1569 | 1 | — | 0080-elements-1.js |
| pinchApply | 1572 | 9 | — | 0080-elements-1.js |
| freezeLong | 1585 | 9 | — | 0080-elements-1.js |
| thawLong | 1594 | 1 | — | 0080-elements-1.js |
| bindPinch | 1595 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1705 | 1 | — | 0080-elements-1.js |
| makeKey | 1744 | 44 | — | 0080-elements-1.js |
| bindPress | 1791 | 26 | — | 0080-elements-1.js |
| openVarPop | 1820 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1834 | 1 | — | 0080-elements-1.js |
| symPage | 1838 | 22 | — | 0080-elements-1.js |
| symFields | 1861 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1878 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1926 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1949 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1950 | 12 | — | 0080-elements-1.js |
| foldKeys | 1969 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1985 | 35 | — | 0080-elements-1.js |
| setPage | 2020 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2033 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2046 | 9 | — | 0080-elements-1.js |
| progOn | 2066 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2067 | 4 | — | 0080-elements-1.js |
| progType | 2072 | 7 | — | 0080-elements-1.js |
| progInt | 2080 | 5 | — | 0080-elements-1.js |
| progParts | 2085 | 11 | — | 0080-elements-1.js |
| progBand | 2097 | 10 | progEl | 0080-elements-1.js |
| progSave | 2107 | 1 | — | 0080-elements-1.js |
| rpnClean | 2123 | 9 | — | 0080-elements-1.js |
| rpnItem | 2133 | 8 | — | 0080-elements-1.js |
| rpnLine | 2142 | 1 | — | 0080-elements-1.js |
| rpnFill | 2144 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2151 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2158 | 1 | — | 0080-elements-1.js |
| rpnSave | 2160 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2161 | 1 | — | 0080-elements-1.js |
| rpnKey | 2165 | 7 | — | 0080-elements-1.js |
| rpnArg | 2175 | 14 | — | 0080-elements-1.js |
| rpnWork | 2192 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2202 | 1 | — | 0080-elements-1.js |
| rpnTake | 2203 | 15 | — | 0080-elements-1.js |
| rpnOp | 2218 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2243 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2254 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2265 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2271 | 7 | — | 0080-elements-1.js |
| rpnShown | 2282 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2295 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2326 | 6 | — | 0080-elements-1.js |
| progRefresh | 2333 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2338 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2384 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2389 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2407 | 8 | — | 0080-elements-1.js |
| tgt | 2419 | 1 | — | 0080-elements-1.js |
| targetChanged | 2420 | 1 | — | 0080-elements-1.js |
| boxSelected | 2422 | 1 | — | 0080-elements-1.js |
| insert | 2423 | 32 | — | 0080-elements-1.js |
| naturalKey | 2460 | 17 | — | 0080-elements-1.js |
| naturalMove | 2479 | 11 | — | 0080-elements-1.js |
| mlOn | 2497 | 1 | — | 0080-elements-1.js |
| mlLoad | 2498 | 10 | — | 0080-elements-1.js |
| mlSetup | 2509 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2538 | 1 | — | 0080-elements-1.js |
| mlFromField | 2541 | 12 | — | 0080-elements-1.js |
| mlChanged | 2554 | 12 | — | 0080-elements-1.js |
| mlTidy | 2569 | 5 | — | 0080-elements-1.js |
| mlWords | 2575 | 5 | — | 0080-elements-1.js |
| mlTeX | 2585 | 15 | — | 0080-elements-1.js |
| mlInsert | 2601 | 11 | — | 0080-elements-1.js |
| mlAction | 2613 | 9 | — | 0080-elements-1.js |
| action | 2622 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2712 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2830 | 14 | — | 0080-elements-1.js |
| autosize | 2844 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2866 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2873 | 15 | — | 0080-elements-1.js |
| revealX | 2888 | 15 | — | 0080-elements-1.js |
| focusExpr | 2903 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2921 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2953 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2969 | 7 | — | 0090-elements-2.js |
| normalizeField | 2976 | 7 | — | 0090-elements-2.js |
| noteField | 2993 | 9 | — | 0090-elements-2.js |
| stepField | 3002 | 13 | — | 0090-elements-2.js |
| syncTyping | 3017 | 1 | — | 0090-elements-2.js |
| exprChanged | 3018 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3039 | 1 | — | 0090-elements-2.js |
| updateMathView | 3043 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3073 | 8 | — | 0090-elements-2.js |
| mathMarks | 3084 | 9 | — | 0090-elements-2.js |
| naturalSource | 3096 | 8 | — | 0090-elements-2.js |
| revealAt | 3104 | 10 | — | 0090-elements-2.js |
| revealIn | 3115 | 5 | — | 0090-elements-2.js |
| inputNotes | 3149 | 72 | — | 0090-elements-2.js |
| withNotes | 3222 | 10 | — | 0090-elements-2.js |
| previewFor | 3234 | 25 | — | 0090-elements-2.js |
| runPreview | 3259 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3296 | 16 | — | 0090-elements-2.js |
| shownText | 3313 | 6 | — | 0090-elements-2.js |
| displayResult | 3319 | 6 | — | 0090-elements-2.js |
| copyResultText | 3327 | 5 | — | 0090-elements-2.js |
| latexOf | 3335 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3369 | 20 | — | 0090-elements-2.js |
| ungroupText | 3391 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3397 | 4 | — | 0090-elements-2.js |
| resultText | 3401 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3412 | 40 | — | 0090-elements-2.js |
| supText | 3465 | 1 | — | 0090-elements-2.js |
| topApprox | 3467 | 13 | — | 0090-elements-2.js |
| resultLines | 3481 | 7 | — | 0090-elements-2.js |
| hasUnits | 3489 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3494 | 7 | — | 0090-elements-2.js |
| numberNodes | 3504 | 41 | — | 0090-elements-2.js |
| plainInto | 3546 | 13 | — | 0090-elements-2.js |
| groupText | 3565 | 14 | — | 0090-elements-2.js |
| mathWords | 3583 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3647 | 8 | — | 0090-elements-2.js |
| mjLoad | 3661 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3681 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3718 | 7 | — | 0090-elements-2.js |
| showResult | 3725 | 20 | — | 0090-elements-2.js |
| fitLines | 3747 | 27 | — | 0090-elements-2.js |
| mathResult | 3780 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3920 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3921 | 6 | — | 0090-elements-2.js |
| endsOpen | 3928 | 1 | — | 0090-elements-2.js |
| localMessage | 3929 | 13 | — | 0090-elements-2.js |
| sayable | 3950 | 1 | — | 0090-elements-2.js |
| POLE | 3951 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3952 | 1 | — | 0090-elements-2.js |
| typedCall | 3954 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3965 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3978 | 1 | — | 0100-giac-1.js |
| casKind | 3979 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3998 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4010 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4020 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4030 | 10 | — | 0100-giac-1.js |
| casHint | 4042 | 13 | — | 0100-giac-1.js |
| casLoad | 4058 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4062 | 9 | — | 0100-giac-1.js |
| casFailText | 4073 | 1 | — | 0100-giac-1.js |
| casPlain | 4080 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4081 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4086 | 6 | — | 0100-giac-1.js |
| casSame | 4094 | 5 | — | 0100-giac-1.js |
| casNum | 4115 | 6 | — | 0100-giac-1.js |
| casClose | 4123 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4128 | 1 | — | 0100-giac-1.js |
| listOf | 4129 | 1 | — | 0100-giac-1.js |
| casCheck | 4130 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4238 | 5 | — | 0100-giac-1.js |
| casDefinite | 4248 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4300 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4332 | 23 | — | 0100-giac-1.js |
| topSplit | 4356 | 9 | — | 0100-giac-1.js |
| casAngled | 4371 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4377 | 12 | — | 0100-giac-1.js |
| casTry | 4389 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4524 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4543 | 65 | — | 0100-giac-1.js |
| topArgs | 4609 | 10 | — | 0100-giac-1.js |
| engineForm | 4623 | 77 | — | 0100-giac-1.js |
| exactAgain | 4711 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4722 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4759 | 15 | — | 0100-giac-1.js |
| quantityName | 4774 | 1 | — | 0100-giac-1.js |
| dimText | 4776 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4788 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4793 | 25 | — | 0100-giac-1.js |
| showPreview | 4826 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4838 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4839 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4840 | 36 | — | 0100-giac-1.js |
| inchHint | 4879 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4890 | 1 | — | 0100-giac-1.js |
| symbolNote | 4893 | 20 | — | 0100-giac-1.js |
| inchNote | 4913 | 11 | — | 0100-giac-1.js |
| cutMessage | 4925 | 6 | — | 0100-giac-1.js |
| commit | 4943 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4955 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5220 | 1 | — | 0100-giac-1.js |
| keptStale | 5221 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5223 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5227 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5234 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5278 | 19 | — | 0100-giac-1.js |
| releaseKept | 5299 | 31 | kept | 0100-giac-1.js |
| keptCut | 5335 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5383 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5406 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5416 | 16 | — | 0100-giac-1.js |
| definitionMade | 5432 | 27 | — | 0100-giac-1.js |
| setInput | 5459 | 8 | — | 0100-giac-1.js |
| ansResolved | 5473 | 13 | — | 0110-giac-2.js |
| ansAgain | 5491 | 22 | ansLater | 0110-giac-2.js |
| announce | 5536 | 7 | — | 0110-giac-2.js |
| formBoxes | 5569 | 1 | — | 0110-giac-2.js |
| cfRow | 5571 | 1 | — | 0110-giac-2.js |
| cfCol | 5572 | 1 | — | 0110-giac-2.js |
| cfOp | 5573 | 1 | — | 0110-giac-2.js |
| cfBig | 5574 | 1 | — | 0110-giac-2.js |
| cfT | 5575 | 1 | — | 0110-giac-2.js |
| cfLbl | 5576 | 1 | — | 0110-giac-2.js |
| textWidth | 5676 | 1 | — | 0110-giac-2.js |
| cfTeX | 5678 | 1 | — | 0110-giac-2.js |
| renderTeX | 5679 | 4 | — | 0110-giac-2.js |
| scanBox | 5687 | 11 | — | 0110-giac-2.js |
| boxText | 5699 | 5 | — | 0110-giac-2.js |
| isName | 5704 | 1 | — | 0110-giac-2.js |
| asUnknown | 5707 | 5 | — | 0110-giac-2.js |
| formUnknown | 5715 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5717 | 9 | — | 0110-giac-2.js |
| formVar | 5727 | 5 | — | 0110-giac-2.js |
| formValue | 5732 | 10 | — | 0110-giac-2.js |
| eqNames | 5743 | 4 | — | 0110-giac-2.js |
| countEq | 5747 | 1 | — | 0110-giac-2.js |
| formProblems | 5749 | 36 | — | 0110-giac-2.js |
| formMissing | 5786 | 9 | — | 0110-giac-2.js |
| openForm | 5796 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5917 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5979 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6003 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6053 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6057 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6092 | 7 | — | 0110-giac-2.js |
| showCellPos | 6099 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6104 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6132 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6142 | 1 | — | 0110-giac-2.js |
| buildEquations | 6143 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6177 | 2 | — | 0110-giac-2.js |
| removeEquation | 6179 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6190 | 6 | — | 0110-giac-2.js |
| eqSide | 6197 | 5 | — | 0110-giac-2.js |
| solveExpr | 6202 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6216 | 4 | — | 0110-giac-2.js |
| closeForm | 6220 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6232 | 4 | — | 0110-giac-2.js |
| focusBox | 6239 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6248 | 11 | — | 0110-giac-2.js |
| formEnter | 6262 | 17 | — | 0110-giac-2.js |
| formChanged | 6279 | 63 | — | 0110-giac-2.js |
| revealResult | 6346 | 14 | — | 0110-giac-2.js |
| formInsert | 6361 | 17 | — | 0110-giac-2.js |
| formCalculate | 6378 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6403 | 8 | — | 0110-giac-2.js |
| formRestore | 6411 | 8 | — | 0110-giac-2.js |
| formRemember | 6420 | 19 | — | 0110-giac-2.js |
| keepDraft | 6442 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6447 | 5 | — | 0110-giac-2.js |
| formStep | 6453 | 14 | — | 0110-giac-2.js |
| formClear | 6467 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6478 | 23 | — | 0110-giac-2.js |
| matrixCells | 6502 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6512 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6525 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6542 | 11 | — | 0110-giac-2.js |
| pasteValue | 6555 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6563 | 10 | — | 0110-giac-2.js |
| pastedValues | 6574 | 12 | — | 0110-giac-2.js |
| pasteText | 6588 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6594 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6661 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6670 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6699 | 27 | — | 0110-giac-2.js |
| parseBlock | 6726 | 17 | — | 0110-giac-2.js |
| formPaste | 6743 | 42 | — | 0110-giac-2.js |
| splitTop | 6787 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6798 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6841 | 8 | — | 0110-giac-2.js |
| hasX | 6855 | 1 | — | 0110-giac-2.js |
| hasVar | 6856 | 1 | — | 0110-giac-2.js |
| r6 | 6857 | 1 | — | 0110-giac-2.js |
| eqVars | 6858 | 4 | — | 0110-giac-2.js |
| formGraphable | 6862 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6882 | 11 | — | 0110-giac-2.js |
| around | 6893 | 1 | — | 0110-giac-2.js |
| pairText | 6894 | 1 | — | 0110-giac-2.js |
| formGraph | 6895 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6979 | 11 | — | 0120-giac-3.js |
| plotSystem | 6991 | 15 | — | 0120-giac-3.js |
| matrixRows | 7017 | 15 | — | 0120-giac-3.js |
| graphRoute | 7032 | 32 | — | 0120-giac-3.js |
| graphOf | 7064 | 23 | — | 0120-giac-3.js |
| graphLabel | 7088 | 2 | — | 0120-giac-3.js |
| plottable | 7095 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7104 | 1 | — | 0120-giac-3.js |
| beforeClose | 7106 | 4 | — | 0120-giac-3.js |
| selectBox | 7112 | 17 | — | 0120-giac-3.js |
| firstPart | 7131 | 5 | — | 0120-giac-3.js |
| referenceParts | 7147 | 5 | — | 0120-giac-3.js |
| referenceText | 7152 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7153 | 1 | — | 0120-giac-3.js |
| lineRefs | 7154 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7155 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7177 | 18 | — | 0120-giac-3.js |
| insertText | 7198 | 7 | — | 0120-giac-3.js |
| wrapValue | 7205 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7219 | 7 | — | 0120-giac-3.js |
| roundHowText | 7227 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7233 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7258 | 4 | — | 0120-giac-3.js |
| halfUlp | 7263 | 5 | — | 0120-giac-3.js |
| keptValue | 7275 | 7 | — | 0120-giac-3.js |
| applyUnc | 7284 | 10 | — | 0120-giac-3.js |
| settlePM | 7298 | 1 | — | 0120-giac-3.js |
| settleUnc | 7303 | 21 | — | 0120-giac-3.js |
| pmRight | 7342 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7343 | 1 | — | 0120-giac-3.js |
| lossKind | 7344 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7359 | 1 | — | 0120-giac-3.js |
| lossFound | 7362 | 17 | — | 0120-giac-3.js |
| settleLoss | 7381 | 31 | — | 0120-giac-3.js |
| lossPreview | 7414 | 6 | — | 0120-giac-3.js |
| decParts | 7422 | 6 | — | 0120-giac-3.js |
| sigDigits | 7429 | 1 | — | 0120-giac-3.js |
| roundSig | 7431 | 12 | — | 0120-giac-3.js |
| decAgree | 7444 | 7 | — | 0120-giac-3.js |
| curPrecision | 7452 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7456 | 1 | — | 0120-giac-3.js |
| ansBack | 7472 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7491 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7494 | 1 | — | 0120-giac-3.js |
| bigTried | 7495 | 1 | — | 0120-giac-3.js |
| hpGet | 7496 | 1 | — | 0120-giac-3.js |
| selUnc | 7500 | 5 | — | 0120-giac-3.js |
| lineUsable | 7506 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7508 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7512 | 5 | — | 0120-giac-3.js |
| refApprox | 7518 | 10 | — | 0120-giac-3.js |
| refineRefs | 7532 | 30 | — | 0120-giac-3.js |
| lineAgain | 7567 | 1 | — | 0120-giac-3.js |
| bigExact | 7568 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7610 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7622 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7628 | 4 | — | 0120-giac-3.js |
| insertResult | 7633 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7671 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7680 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7682 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7688 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7689 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7697 | 1 | — | 0120-giac-3.js |
| renderHistory | 7705 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7744 | 4 | — | 0120-giac-3.js |
| drawOlder | 7748 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7763 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7767 | 12 | — | 0120-giac-3.js |
| historyItem | 7780 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7843 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7869 | 16 | — | 0120-giac-3.js |
| oneItems | 7890 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7891 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7892 | 11 | — | 0120-giac-3.js |
| oneLines | 7903 | 14 | — | 0120-giac-3.js |
| edgeFade | 7919 | 6 | — | 0120-giac-3.js |
| fadeSel | 7929 | 1 | — | 0120-giac-3.js |
| fadesIn | 7930 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7943 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7952 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7978 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8029 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8030 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8038 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8072 | 89 | — | 0120-giac-3.js |
| functionOfX | 8164 | 8 | — | 0120-giac-3.js |
| outerParens | 8173 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8192 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8251 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8261 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8271 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8284 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8288 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8300 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8311 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8314 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8334 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8340 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8341 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8348 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8375 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8395 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8505 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8547 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8736 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8801 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8833 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8853 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9965 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9977 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10000 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10003 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10007 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10024 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10025 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10037 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10048 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10110 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10149 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10264 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10306 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10313 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10314 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10327 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10328 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10329 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10335 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10361 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10369 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10435 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10477 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10486 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10495 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10504 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10514 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10528 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10544 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10549 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10561 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10562 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10563 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10564 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10565 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10569 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10572 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10583 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10584 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10599 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10613 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10614 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10616 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10651 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10667 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10685 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10686 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10697 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10710 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10744 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10757 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10897 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10906 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10923 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10932 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10953 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10959 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10980 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10986 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10996 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11011 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11043 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11048 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11087 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11106 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11150 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11217 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11225 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11245 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11250 | 14 | — | 0160-examples.js |
| runStarter | 11264 | 6 | nextOpts | 0160-examples.js |
| useExample | 11412 | 5 | — | 0160-examples.js |
| openExamples | 11417 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11451 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11486 | 7 | — | 0170-catalogs.js |
| catName | 11530 | 1 | — | 0170-catalogs.js |
| openCatalog | 11649 | 73 | — | 0170-catalogs.js |
| catalogRow | 11722 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11755 | 11 | — | 0170-catalogs.js |
| useItem | 11766 | 5 | — | 0170-catalogs.js |
| unitText | 11808 | 5 | — | 0170-catalogs.js |
| loadSugData | 11813 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11820 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11848 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11864 | 15 | — | 0170-catalogs.js |
| unitsIn | 11881 | 14 | — | 0170-catalogs.js |
| unitNote | 11895 | 1 | — | 0170-catalogs.js |
| conversionChips | 11897 | 13 | — | 0170-catalogs.js |
| nameChips | 11912 | 40 | — | 0170-catalogs.js |
| unitCategory | 11953 | 4 | — | 0170-catalogs.js |
| showSuggest | 11957 | 11 | — | 0170-catalogs.js |
| applySuggest | 11969 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11990 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12030 | 62 | — | 0170-catalogs.js |
| argContext | 12097 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12115 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12150 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12178 | 1 | — | 0180-plot.js |
| topParts | 12180 | 12 | — | 0180-plot.js |
| topEquals | 12193 | 9 | — | 0180-plot.js |
| lineItems | 12205 | 28 | — | 0180-plot.js |
| equal2dKey | 12237 | 1 | — | 0180-plot.js |
| equal2dFor | 12238 | 9 | — | 0180-plot.js |
| plotItems | 12247 | 7 | — | 0180-plot.js |
| itemDefines | 12257 | 1 | — | 0180-plot.js |
| boxKind | 12270 | 1 | — | 0180-plot.js |
| tRange | 12272 | 1 | — | 0180-plot.js |
| sampleCurve | 12274 | 27 | — | 0180-plot.js |
| marchCells | 12303 | 48 | — | 0180-plot.js |
| gridAxis | 12351 | 1 | — | 0180-plot.js |
| computeImplicit | 12353 | 45 | — | 0180-plot.js |
| implicitWindow | 12399 | 8 | — | 0180-plot.js |
| shownExpr | 12410 | 1 | — | 0180-plot.js |
| setItems | 12411 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12451 | 1 | — | 0190-sliders.js |
| sliderLetters | 12453 | 13 | — | 0190-sliders.js |
| withSliders | 12467 | 4 | — | 0190-sliders.js |
| sliderOf | 12474 | 9 | — | 0190-sliders.js |
| sliderSet | 12483 | 5 | — | 0190-sliders.js |
| sliderNum | 12489 | 5 | — | 0190-sliders.js |
| sliderValues | 12494 | 5 | — | 0190-sliders.js |
| sliderShown | 12499 | 1 | — | 0190-sliders.js |
| sliderBox | 12502 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12628 | 22 | — | 0190-sliders.js |
| sliderGif | 12652 | 39 | — | 0190-sliders.js |
| frameWithBand | 12692 | 12 | — | 0190-sliders.js |
| closedCurve | 12706 | 6 | — | 0190-sliders.js |
| selfCrossings | 12718 | 35 | — | 0190-sliders.js |
| crossesItself | 12753 | 38 | — | 0190-sliders.js |
| overlapShare | 12794 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12830 | 1 | — | 0190-sliders.js |
| curveValue | 12831 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12845 | 23 | — | 0190-sliders.js |
| computeCurves | 12868 | 9 | — | 0190-sliders.js |
| curvesBox | 12878 | 8 | — | 0190-sliders.js |
| drawCurves | 12886 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12906 | 10 | — | 0190-sliders.js |
| openPlot | 12916 | 189 | — | 0190-sliders.js |
| openPlotWith | 13113 | 30 | — | 0190-sliders.js |
| askEngine | 13149 | 4 | — | 0190-sliders.js |
| numValue | 13157 | 4 | — | 0190-sliders.js |
| exactText | 13162 | 4 | — | 0190-sliders.js |
| applyPending | 13167 | 35 | — | 0190-sliders.js |
| compute | 13202 | 90 | — | 0190-sliders.js |
| autoView | 13292 | 50 | — | 0190-sliders.js |
| ctlRoom | 13343 | 4 | — | 0190-sliders.js |
| withoutRoom | 13348 | 5 | — | 0190-sliders.js |
| gifRoom | 13354 | 5 | — | 0190-sliders.js |
| niceStep | 13359 | 6 | — | 0190-sliders.js |
| engineNum | 13366 | 3 | — | 0190-sliders.js |
| fmt | 13370 | 7 | — | 0190-sliders.js |
| gridValues | 13379 | 8 | — | 0190-sliders.js |
| viewOk | 13388 | 4 | — | 0190-sliders.js |
| draw | 13392 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13503 | 27 | — | 0190-sliders.js |
| shortValue | 13532 | 10 | — | 0190-sliders.js |
| zoom | 13542 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13573 | 134 | — | 0190-sliders.js |
| showPoint | 13707 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13733 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13782 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13783 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13788 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13804 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13808 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13809 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13824 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13850 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13857 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13872 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13913 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13917 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13918 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13920 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13929 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13940 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13951 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13962 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13986 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13999 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14020 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14027 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14034 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14053 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14071 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14073 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14086 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14113 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14115 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14120 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14133 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14141 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14143 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14162 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14185 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14191 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14198 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14217 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14243 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14255 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14268 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14275 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14276 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14278 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14279 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14285 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14302 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14329 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14397 | 56 | — | 0230-area.js |
| syncAreaBox | 14454 | 8 | — | 0230-area.js |
| setAreaOpen | 14464 | 11 | — | 0230-area.js |
| revToggled | 14477 | 11 | — | 0230-area.js |
| revFailed | 14496 | 6 | — | 0230-area.js |
| revLit | 14502 | 1 | — | 0230-area.js |
| revTo3d | 14503 | 25 | — | 0230-area.js |
| revHint | 14530 | 5 | — | 0230-area.js |
| revReady | 14537 | 7 | — | 0230-area.js |
| buildShapes | 14548 | 27 | — | 0230-area.js |
| buildShapes2d | 14575 | 1 | — | 0230-area.js |
| drawShape2d | 14578 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14589 | 19 | — | 0230-area.js |
| areaG | 14608 | 1 | — | 0230-area.js |
| areaTyped | 14612 | 1 | — | 0230-area.js |
| areaPairChanged | 14613 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14680 | 16 | — | 0230-area.js |
| findCrossings | 14698 | 32 | — | 0230-area.js |
| niceNumber | 14732 | 14 | — | 0230-area.js |
| short | 14746 | 1 | — | 0230-area.js |
| numberPart | 14748 | 4 | — | 0230-area.js |
| splitRoots | 14753 | 8 | — | 0230-area.js |
| computeArea | 14764 | 10 | — | 0230-area.js |
| areaKey | 14775 | 4 | — | 0230-area.js |
| showAreaMode | 14779 | 7 | — | 0230-area.js |
| setAreaMode | 14786 | 11 | — | 0230-area.js |
| revealArea | 14798 | 9 | — | 0230-area.js |
| computeAreaOnly | 14808 | 72 | — | 0230-area.js |
| numberPartVec | 14880 | 1 | — | 0230-area.js |
| seriesY | 14883 | 11 | — | 0230-area.js |
| drawArea | 14894 | 88 | — | 0230-area.js |
| fmtK | 14983 | 5 | — | 0230-area.js |
| revState | 14989 | 4 | — | 0230-area.js |
| revUndoable | 14993 | 12 | — | 0230-area.js |
| revRestore | 15005 | 7 | — | 0230-area.js |
| revOpen | 15013 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15032 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15033 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15035 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15039 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15049 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15052 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15065 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15099 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15106 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15114 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15134 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15144 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15148 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15203 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15205 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15343 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15370 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15450 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15592 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15624 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15637 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15653 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15654 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15656 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15668 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15681 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15688 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15692 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15703 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15909 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15926 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16092 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16110 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16113 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16137 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16157 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16164 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16189 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16202 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16268 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16382 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16417 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16430 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16459 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16481 | 1 | — | 0260-volume.js |
| shapeTo3d | 16483 | 7 | — | 0260-volume.js |
| buildVolume3d | 16490 | 141 | — | 0260-volume.js |
| volumeAuto | 16633 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16645 | 6 | — | 0260-volume.js |
| drawSphere | 16653 | 25 | — | 0260-volume.js |
| clearVolume | 16679 | 8 | — | 0260-volume.js |
| setVolumeShade | 16689 | 14 | — | 0260-volume.js |
| solidNow | 16711 | 7 | — | 0260-volume.js |
| showSolidValues | 16718 | 17 | — | 0260-volume.js |
| solidRefresh | 16736 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16741 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16748 | 30 | — | 0260-volume.js |
| volumeSetup | 16779 | 10 | — | 0260-volume.js |
| realRegion | 16799 | 9 | — | 0260-volume.js |
| findRealRegion | 16808 | 58 | — | 0260-volume.js |
| signChanges | 16867 | 9 | — | 0260-volume.js |
| polar | 16876 | 1 | — | 0260-volume.js |
| regionExpr | 16879 | 6 | — | 0260-volume.js |
| regionNumeric | 16887 | 10 | — | 0260-volume.js |
| regionDigits | 16898 | 1 | — | 0260-volume.js |
| regionExact | 16904 | 1 | — | 0260-volume.js |
| regionIntegral | 16907 | 9 | — | 0260-volume.js |
| aboutValue | 16917 | 1 | — | 0260-volume.js |
| computeVolume | 16920 | 32 | — | 0260-volume.js |
| encOffer | 16955 | 9 | — | 0260-volume.js |
| computeSurface | 16966 | 64 | — | 0260-volume.js |
| encD | 17053 | 1 | — | 0260-volume.js |
| encGrid | 17055 | 5 | — | 0260-volume.js |
| encParts | 17061 | 22 | — | 0260-volume.js |
| encEdge | 17085 | 14 | — | 0260-volume.js |
| nearSimples | 17100 | 12 | — | 0260-volume.js |
| nearSimple | 17112 | 1 | — | 0260-volume.js |
| shiftSq | 17114 | 1 | — | 0260-volume.js |
| encValues | 17116 | 1 | — | 0260-volume.js |
| encRound | 17118 | 39 | — | 0260-volume.js |
| encRect | 17159 | 33 | — | 0260-volume.js |
| encSum | 17194 | 28 | — | 0260-volume.js |
| encNumeric | 17224 | 6 | — | 0260-volume.js |
| encText | 17231 | 12 | — | 0260-volume.js |
| encExpr | 17245 | 13 | — | 0260-volume.js |
| encIntegral | 17260 | 20 | — | 0260-volume.js |
| encRegion | 17283 | 34 | — | 0260-volume.js |
| computeEnclosed | 17318 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17408 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17409 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17423 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17440 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17442 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17541 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17613 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17630 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17630 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17632 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17639 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17654 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17662 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17668 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17702 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17712 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17723 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17807 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17813 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17831 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17904 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17906 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17915 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17940 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17971 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18037 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18057 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18070 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18081 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18082 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18088 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18138 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18139 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18145 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18169 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18178 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18209 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18216 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18219 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18226 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18244 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18248 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18271 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18278 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18283 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18284 | 176 | — | 0290-3d-plot-1.js |
| zRange3d | 18461 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18474 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18524 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18532 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18548 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18582 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18600 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18601 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18608 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18614 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18626 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18631 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18646 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18665 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18686 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18736 | 10 | — | 0290-3d-plot-1.js |
| labText | 18747 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18750 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18751 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18762 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18777 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18782 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18801 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18816 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18845 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18847 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18849 | 1 | — | 0290-3d-plot-1.js |
| digits | 18851 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18861 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18865 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18872 | 29 | — | 0290-3d-plot-1.js |
| digText | 18902 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18911 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18913 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18915 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18919 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18931 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19011 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19020 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19036 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19043 | 164 | — | 0290-3d-plot-1.js |
| legend3d | 19210 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19237 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19266 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19287 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19299 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19312 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19325 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19385 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19388 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19417 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19495 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19526 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19568 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19614 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19621 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19627 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19636 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19641 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19647 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19648 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19649 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19653 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19654 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19655 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19663 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19715 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19739 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19796 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19826 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19857 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19881 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19888 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19943 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19950 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20161 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20180 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20223 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20226 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20227 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20229 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20233 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20239 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20354 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20402 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20422 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20557 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20570 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20627 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20748 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20913 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20956 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21156 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21177 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21179 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21190 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21209 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21240 | 1 | — | 0310-3d-plot-3.js |
| pp | 21242 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21245 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21252 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21262 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21269 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21307 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21347 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21355 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21362 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21392 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21394 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21401 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21418 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21432 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21507 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21622 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21692 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21721 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21774 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21799 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21858 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21870 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22122 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22126 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22909 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22922 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22943 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22974 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23194 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23195 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23197 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23206 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23207 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23209 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23212 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23213 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23219 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23230 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23231 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23244 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23277 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23289 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23309 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23332 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23356 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23377 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23392 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23412 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23437 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23447 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23470 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23499 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24021 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24027 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24029 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24048 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24106 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24110 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24116 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24124 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24136 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24336 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24339 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24342 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24343 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24344 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24370 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24377 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24389 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24398 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24418 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24441 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24447 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24451 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24470 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24508 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24552 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24586 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24588 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24589 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24595 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24597 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24609 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24622 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24634 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24645 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24664 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24677 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24699 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24706 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24718 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24723 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24768 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24796 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24811 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24848 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24916 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 25125 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25150 | 14 | — | 0380-user-definitions.js |
| noteNames | 25165 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25181 | 26 | — | 0380-user-definitions.js |
| renameDef | 25211 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25220 | 1 | — | 0380-user-definitions.js |
| openDefs | 25221 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25368 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25376 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25395 | 9 | — | 0390-exchange-rates.js |
| openRates | 25404 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25438 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25448 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25449 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25458 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25469 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25479 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25523 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25543 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25554 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25567 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25580 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25581 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25616 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25617 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25631 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25655 | 4 | — | 0400-history-search-selection.js |
| answerNumber | 25659 | 16 | — | 0400-history-search-selection.js |
| valueNumber | 25678 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25686 | 12 | — | 0400-history-search-selection.js |
| selMore | 25698 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25768 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25773 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25784 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25789 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 25805 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25814 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25839 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25864 | 12 | — | 0410-memory-keys.js |
| showMemory | 25876 | 6 | — | 0410-memory-keys.js |
| memOp | 25888 | 17 | memory | 0410-memory-keys.js |
| memRecall | 25905 | 3 | — | 0410-memory-keys.js |
| memAdd | 25908 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25958 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25975 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25985 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25991 | 5 | — | 0420-what-is-new.js |
| closeNews | 25998 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25999 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26044 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26067 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26068 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26071 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26082 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26084 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26113 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26123 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26128 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26137 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26187 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26189 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26205 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26214 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26223 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26241 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26263 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26281 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26290 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26307 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26310 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26316 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26325 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26335 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26346 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26369 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26390 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26391 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26405 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26411 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26417 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26432 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26536 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26543 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26571 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26577 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26586 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26593 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26602 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26607 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26612 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26613 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26614 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26623 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26628 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26639 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26646 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26670 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26673 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26690 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26721 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26728 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26731 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26734 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26738 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26749 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26768 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26983 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27001 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27003 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27011 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27014 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27023 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27030 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27037 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27065 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27066 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27070 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27082 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27096 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27158 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27191 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27280 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27293 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27326 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27389 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27391 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27427 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27434 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27436 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27437 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27439 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27439 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27440 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27442 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27444 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27445 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27448 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27452 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27452 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27454 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27455 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27456 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27458 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27460 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27473 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27479 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27482 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27483 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27487 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27548 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27558 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27568 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27671 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27746 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27796 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27869 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27909 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27914 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27920 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27978 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27985 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27987 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28007 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28008 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28009 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28011 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28014 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28015 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28061 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28076 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28080 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28086 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28092 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28138 | 1 | — | 0450-conversion.js |
| fuelFrom | 28139 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28142 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28161 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28163 | 5 | — | 0460-statistics-1.js |
| statNum | 28169 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28184 | 5 | — | 0460-statistics-1.js |
| statVal | 28193 | 4 | — | 0460-statistics-1.js |
| statPlain | 28204 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28225 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28237 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28248 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28261 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28268 | 4 | — | 0460-statistics-1.js |
| statMedian | 28278 | 1 | — | 0460-statistics-1.js |
| statSum | 28282 | 5 | — | 0460-statistics-1.js |
| statOne | 28288 | 17 | — | 0460-statistics-1.js |
| allSame | 28308 | 1 | — | 0460-statistics-1.js |
| statLine | 28311 | 17 | — | 0460-statistics-1.js |
| statR2 | 28330 | 10 | — | 0460-statistics-1.js |
| statModels | 28341 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28460 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28470 | 14 | — | 0460-statistics-1.js |
| slipKey | 28512 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28514 | 155 | — | 0460-statistics-1.js |
| importDecode | 28684 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28701 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28722 | 7 | — | 0460-statistics-1.js |
| importParse | 28730 | 33 | — | 0460-statistics-1.js |
| importFailText | 28763 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28774 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28789 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28864 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28888 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28894 | 2 | — | 0460-statistics-1.js |
| noteWord | 28897 | 1 | — | 0460-statistics-1.js |
| noteUses | 28899 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28908 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29559 | 9 | — | 0460-statistics-1.js |
| DISTS | 29569 | 7 | — | 0460-statistics-1.js |
| distCheck | 29578 | 7 | — | 0460-statistics-1.js |
| distPdf | 29586 | 14 | — | 0460-statistics-1.js |
| distMoments | 29618 | 7 | — | 0470-statistics-2.js |
| distRange | 29625 | 8 | — | 0470-statistics-2.js |
| distExpr | 29639 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29656 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29699 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29727 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29743 | 8 | — | 0470-statistics-2.js |
| tickNum | 29751 | 1 | — | 0470-statistics-2.js |
| binStep | 29755 | 10 | — | 0470-statistics-2.js |
| statPoly | 29766 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29787 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29789 | 1 | — | 0470-statistics-2.js |
| statsNow | 29795 | 1 | — | 0470-statistics-2.js |
| statsWith | 29799 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29810 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29833 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29847 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30581 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30944 | 1 | — | 0480-tools-1.js |
| toolMatches | 30945 | 6 | — | 0480-tools-1.js |
| toolTexts | 30956 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30969 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30978 | 4 | — | 0480-tools-1.js |
| toolMoment | 30987 | 1 | — | 0480-tools-1.js |
| toolCopy | 30988 | 1 | — | 0480-tools-1.js |
| toolKeep | 30989 | 1 | — | 0480-tools-1.js |
| toolMemo | 30991 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30992 | 1 | — | 0480-tools-1.js |
| itApi | 30993 | 8 | — | 0480-tools-1.js |
| loadCAD | 31002 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31008 | 4 | — | 0480-tools-1.js |
| cadApi | 31012 | 12 | — | 0480-tools-1.js |
| openCAD | 31024 | 4 | — | 0480-tools-1.js |
| pickCad | 31030 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31055 | 8 | — | 0480-tools-1.js |
| cadArrived | 31063 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 31090 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31093 | 4 | — | 0480-tools-1.js |
| arApi | 31099 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31106 | 3 | — | 0480-tools-1.js |
| loadTech | 31112 | 4 | — | 0480-tools-1.js |
| jsonOf | 31116 | 1 | — | 0480-tools-1.js |
| techApi | 31117 | 23 | — | 0480-tools-1.js |
| openTech | 31140 | 3 | — | 0480-tools-1.js |
| addToolLine | 31145 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31158 | 1 | — | 0480-tools-1.js |
| itKindOf | 31163 | 15 | — | 0480-tools-1.js |
| itWork | 31178 | 4 | — | 0480-tools-1.js |
| itPreview | 31183 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 31192 | 8 | — | 0480-tools-1.js |
| updateItBand | 31203 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31219 | 3 | — | 0480-tools-1.js |
| useTool | 31222 | 11 | — | 0480-tools-1.js |
| toolRow | 31233 | 5 | — | 0480-tools-1.js |
| openTools | 31238 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31281 | 2 | — | 0480-tools-1.js |
| PV | 31284 | 23 | — | 0480-tools-1.js |
| PHYS | 31309 | 144 | — | 0480-tools-1.js |
| sigDigits | 31454 | 8 | — | 0480-tools-1.js |
| sigRound | 31464 | 13 | — | 0480-tools-1.js |
| unitShow | 31478 | 1 | — | 0480-tools-1.js |
| supNum | 31479 | 1 | — | 0480-tools-1.js |
| unitDim | 31482 | 8 | — | 0480-tools-1.js |
| physValue | 31492 | 11 | — | 0480-tools-1.js |
| physParse | 31504 | 6 | — | 0480-tools-1.js |
| physSolve | 31511 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31551 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31748 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31749 | 1 | — | 0480-tools-1.js |
| prRng | 31752 | 5 | — | 0480-tools-1.js |
| prGcd | 31757 | 1 | — | 0480-tools-1.js |
| prQ | 31758 | 1 | — | 0480-tools-1.js |
| prQtext | 31759 | 1 | — | 0480-tools-1.js |
| prPoly | 31762 | 9 | — | 0480-tools-1.js |
| prMake | 31772 | 75 | — | 0480-tools-1.js |
| prSteps | 31848 | 1 | — | 0480-tools-1.js |
| prAsk | 31849 | 6 | — | 0480-tools-1.js |
| prAnswer | 31856 | 8 | — | 0480-tools-1.js |
| prParts | 31865 | 7 | — | 0480-tools-1.js |
| prJudge | 31873 | 23 | — | 0480-tools-1.js |
| prHint | 31897 | 11 | — | 0480-tools-1.js |
| prRedo | 31908 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31909 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31910 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31914 | 2 | — | 0480-tools-1.js |
| prIsIT | 31916 | 1 | — | 0480-tools-1.js |
| prSub | 31917 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31918 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31919 | 76 | — | 0480-tools-1.js |
| prAskIT | 31995 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32021 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32033 | 18 | — | 0480-tools-1.js |
| prHintIT | 32052 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32080 | 32 | — | 0480-tools-1.js |
| itGoName | 32228 | 6 | — | 0490-tools-2.js |
| itGo | 32234 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32239 | 23 | — | 0490-tools-2.js |
| openITIndex | 32262 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32276 | 13 | — | 0490-tools-2.js |
| prPrint | 32289 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32299 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32409 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32493 | 1 | — | 0490-tools-2.js |
| cardOf | 32502 | 1 | — | 0490-tools-2.js |
| levelName | 32503 | 1 | — | 0490-tools-2.js |
| openLearn | 32504 | 30 | — | 0490-tools-2.js |
| cardGraph | 32535 | 34 | — | 0490-tools-2.js |
| cardExample | 32572 | 18 | — | 0490-tools-2.js |
| cardSection | 32590 | 1 | — | 0490-tools-2.js |
| symLearned | 32607 | 1 | — | 0490-tools-2.js |
| symDictInto | 32608 | 26 | — | 0490-tools-2.js |
| symExample | 32636 | 5 | — | 0490-tools-2.js |
| symSlider | 32642 | 25 | — | 0490-tools-2.js |
| openSymCard | 32668 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32695 | 33 | — | 0490-tools-2.js |
| openCard | 32729 | 34 | — | 0490-tools-2.js |
| autoArgs | 32764 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32774 | 27 | — | 0490-tools-2.js |
| keyWhere | 32805 | 8 | — | 0490-tools-2.js |
| howShown | 32813 | 1 | — | 0490-tools-2.js |
| howGo | 32814 | 1 | — | 0490-tools-2.js |
| howRow | 32815 | 9 | — | 0490-tools-2.js |
| cardForLine | 32825 | 24 | — | 0490-tools-2.js |
| cardKeys | 32850 | 1 | — | 0490-tools-2.js |
| cardHow | 32855 | 7 | — | 0490-tools-2.js |
| lsE | 32863 | 1 | — | 0490-tools-2.js |
| lsS | 32864 | 1 | — | 0490-tools-2.js |
| lessonFill | 32875 | 10 | — | 0490-tools-2.js |
| prHow | 32886 | 1 | — | 0490-tools-2.js |
| unitSheet | 32889 | 10 | — | 0490-tools-2.js |
| newestLine | 32902 | 1 | — | 0490-tools-2.js |
| openToolId | 32903 | 1 | — | 0490-tools-2.js |
| open3dTry | 32904 | 7 | — | 0490-tools-2.js |
| needLine | 32911 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32912 | 36 | — | 0490-tools-2.js |
| openAppCard | 32948 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32967 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32972 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32980 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32992 | 8 | — | 0500-lists.js |
| openLists | 33000 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33010 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33069 | 2 | — | 0510-result-actions.js |
| copyActs | 33071 | 1 | — | 0510-result-actions.js |
| valueSheet | 33072 | 6 | — | 0510-result-actions.js |
| resultSheet | 33080 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33094 | 7 | — | 0510-result-actions.js |
| keepResult | 33106 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33273 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33475 | 33 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33510 | 10 | — | 0520-settings.js |
| fitBar | 33524 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33535 | 10 | — | 0520-settings.js |
| precisionSheet | 33546 | 14 | — | 0520-settings.js |
| cycle | 33560 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33586 | 5 | — | 0530-about.js |
| shareApp | 33592 | 6 | — | 0530-about.js |
| sendFeedback | 33600 | 9 | — | 0530-about.js |
| openAbout | 33609 | 51 | — | 0530-about.js |
| loadLicenses | 33661 | 10 | — | 0530-about.js |
| openLicenses | 33671 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33701 | 1 | — | 0540-pro.js |
| proPrompt | 33707 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33744 | 5 | — | 0540-pro.js |
| openTerms | 33752 | 1 | — | 0540-pro.js |
| cautionLine | 33758 | 4 | — | 0540-pro.js |
| joinSentences | 33763 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33768 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33780 | 1 | — | 0540-pro.js |
| PRO_LINE | 33782 | 24 | — | 0540-pro.js |
| PRO_INFO | 33807 | 32 | — | 0540-pro.js |
| proFeatures | 33843 | 7 | — | 0540-pro.js |
| proIco | 33873 | 6 | — | 0540-pro.js |
| freeFeatures | 33880 | 6 | — | 0540-pro.js |
| openPro | 33886 | 7 | — | 0540-pro.js |
| proStrip | 33897 | 18 | — | 0540-pro.js |
| fillPro | 33915 | 78 | — | 0540-pro.js |
| buyPro | 33993 | 4 | — | 0540-pro.js |
| restorePro | 33997 | 5 | — | 0540-pro.js |
| proChanged | 34003 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34019 | 30 | — | 0550-export.js |
| plainNumber | 34054 | 10 | — | 0550-export.js |
| clearHistImport | 34072 | 4 | histImport | 0550-export.js |
| importHistory | 34076 | 6 | histImport | 0550-export.js |
| csvContext | 34097 | 6 | — | 0550-export.js |
| readContext | 34103 | 13 | — | 0550-export.js |
| mapSnapshot | 34116 | 1 | — | 0550-export.js |
| fitFormOk | 34121 | 1 | — | 0550-export.js |
| histArith | 34127 | 28 | — | 0550-export.js |
| histValueOk | 34155 | 1 | — | 0550-export.js |
| histDec | 34163 | 1 | — | 0550-export.js |
| histKindCell | 34171 | 1 | — | 0550-export.js |
| histValueCell | 34178 | 1 | — | 0550-export.js |
| histSolFits | 34181 | 9 | — | 0550-export.js |
| histValueFits | 34193 | 21 | — | 0550-export.js |
| histToolFromFile | 34218 | 15 | — | 0550-export.js |
| histKeyExpr | 34234 | 1 | — | 0550-export.js |
| histFromComma | 34236 | 7 | — | 0550-export.js |
| histFromFile | 34247 | 6 | — | 0550-export.js |
| histExprFromFile | 34256 | 4 | — | 0550-export.js |
| histMinute | 34262 | 1 | — | 0550-export.js |
| histFileSame | 34275 | 24 | — | 0550-export.js |
| histAnswerKey | 34302 | 6 | — | 0550-export.js |
| histSameLine | 34308 | 13 | — | 0550-export.js |
| histMergeOk | 34324 | 1 | — | 0550-export.js |
| renumberRead | 34329 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34344 | 6 | — | 0550-export.js |
| parseHistoryFile | 34351 | 91 | — | 0550-export.js |
| histLoss | 34455 | 1 | — | 0550-export.js |
| histCsvKey | 34456 | 1 | — | 0550-export.js |
| readHistoryFile | 34465 | 85 | histPinned | 0550-export.js |
| historyFileText | 34554 | 1 | — | 0550-export.js |
| exportHistory | 34557 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34588 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34593 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34601 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34611 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34617 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34626 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34644 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34674 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34697 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34704 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34739 | 7 | — | 0570-back-pause.js |
| resetKeys | 34750 | 20 | — | 0570-back-pause.js |
| resetSheet | 34770 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34795 | 12 | — | 0570-back-pause.js |
| undoReady | 34809 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34813 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34815 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34818 | 7 | — | 0570-back-pause.js |
| resetAll | 34825 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34855 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34861 | 10 | — | 0570-back-pause.js |
| resetUndo | 34871 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34931 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34940 | 9 | — | 0570-back-pause.js |
| plainObj | 34949 | 1 | — | 0570-back-pause.js |
| nameOk | 34951 | 1 | — | 0570-back-pause.js |
| textOk | 34952 | 1 | — | 0570-back-pause.js |
| defVarOk | 34953 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34954 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34957 | 2 | — | 0570-back-pause.js |
| backupValue | 34960 | 51 | — | 0570-back-pause.js |
| backupCheck | 35014 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35063 | 4 | — | 0570-back-pause.js |
| utf8Size | 35088 | 10 | — | 0570-back-pause.js |
| megabytes | 35098 | 1 | — | 0570-back-pause.js |
| groupedInt | 35099 | 1 | — | 0570-back-pause.js |
| backupOver | 35101 | 35 | — | 0570-back-pause.js |
| backupData | 35137 | 23 | — | 0570-back-pause.js |
| backupExport | 35160 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35197 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35211 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35229 | 13 | — | 0570-back-pause.js |
| backupArrived | 35243 | 7 | — | 0570-back-pause.js |
| backupSheet | 35251 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35281 | 12 | — | 0570-back-pause.js |
| backupApply | 35293 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35341 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35342 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35375 | 3 | — | 0580-boot.js |
| activeSkin | 35378 | 1 | — | 0580-boot.js |
| skinFace | 35380 | 6 | — | 0580-boot.js |
| openSettingAt | 35387 | 8 | — | 0580-boot.js |
| openThemes | 35396 | 5 | — | 0580-boot.js |
| closeSkinTip | 35406 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35407 | 21 | skinTip | 0580-boot.js |
| tellBars | 35431 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35441 | 7 | — | 0580-boot.js |
| addKeyHint | 35449 | 4 | — | 0580-boot.js |
| syncKeyHints | 35453 | 6 | — | 0580-boot.js |
| fitKeyHints | 35461 | 13 | — | 0580-boot.js |
| applyTheme | 35475 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35506 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35530 | 20 | — | 0580-boot.js |
| chooseLanguage | 35553 | 5 | — | 0580-boot.js |
| langAutoLabel | 35559 | 5 | — | 0580-boot.js |
| langAutoNote | 35564 | 1 | — | 0580-boot.js |
| setLanguage | 35565 | 25 | — | 0580-boot.js |
| boot | 35614 | 28 | — | 0580-boot.js |
| startupMark | 35647 | 8 | — | 0580-boot.js |
| startEngine | 35655 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
