# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,712、ページの関数の一番上の関数 1,609、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22860 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30690 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29719 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24247 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5158 | 254 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22604 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25683 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27575 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34205 | 205 | settings | 0520-settings.js |
| openPlot | 13499 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16414 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24899 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21690 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32450 | 193 | tools | 0480-tools-1.js |
| openWhole | 8939 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19008 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31428 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20683 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19774 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16637 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21482 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29319 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11244 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 26000 | 147 | user definitions | 0380-user-definitions.js |
| PHYS | 32204 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17200 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16159 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15912 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14198 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21156 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11406 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1690 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2681 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27809 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1564 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10669 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1697 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2187 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2422 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26174 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8069 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2646 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26302 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29592 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1694 | 46 | 2 | keepLine, releaseKept |
| histSel | 1672 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1699 | 7 | 2 | liveCell, liveCellOff |
| page | 1981 | 7 | 2 | setPage, settingsChanged |
| sugData | 12322 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36340 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1672 | 4 | 2 | closeNews, showNews |
| memory | 1674 | 4 | 2 | memAdd, memOp |
| fromBand | 1700 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 541 | 3 | 2 | ansAgain, ansBack |
| committing | 5135 | 3 | 2 | commit, commitWork |
| stopping | 5135 | 3 | 2 | commit, commitWork |
| skinTip | 36405 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1672 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1699 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1770 | 2 | 2 | autoFold, foldKeys |
| refitT | 759 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 840 | 1 | 2 | openSettings, saveSettings |
| livePending | 1698 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5135 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11779 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12322 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35026 | 1 | 2 | clearHistImport, importHistory |
| S | 808 | 81 | 1 | openSettings |
| NF | 879 | 45 | 1 | applyNumFmt |
| commaMode | 879 | 35 | 1 | applyNumFmt |
| engineReady | 3241 | 11 | 1 | startEngine |
| ansNos | 1581 | 8 | 1 | setAnsNos |
| PRO | 1130 | 6 | 1 | proChanged |
| keysFolded | 2231 | 6 | 1 | foldKeys |
| dualKeys | 2187 | 5 | 1 | applyDualKeys |
| histTouching | 1713 | 4 | 1 | histTouchEnd |
| rpnKeys | 2140 | 4 | 1 | buildKeypad |
| digitsSeen | 27019 | 4 | 1 | digitsMark |
| histReveal | 1703 | 3 | 1 | revealHistLine |
| pinch | 1830 | 3 | 1 | bindPinch |
| engineName | 34539 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 551 | 2 | 1 | setAnsFromPage |
| liveRes | 1698 | 2 | 1 | showPreview |
| progEl | 2359 | 2 | 1 | progBand |
| previewTimer | 3241 | 2 | 1 | exprChanged |
| busyTimer | 5135 | 2 | 1 | commitWork |
| flashTimer | 5433 | 2 | 1 | flashRecorded |
| heldTimer | 362 | 1 | 1 | heldNote |
| fitScales | 759 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 332 | 1 | — | 0020-helpers.js |
| trf | 335 | 1 | — | 0020-helpers.js |
| debounce | 340 | 1 | — | 0020-helpers.js |
| vibrate | 341 | 1 | — | 0020-helpers.js |
| own | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 363 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 368 | 4 | — | 0020-helpers.js |
| copyText | 374 | 4 | — | 0020-helpers.js |
| openUrl | 378 | 4 | — | 0020-helpers.js |
| manualLang | 392 | 1 | — | 0020-helpers.js |
| manualUrl | 393 | 1 | — | 0020-helpers.js |
| manualPdf | 394 | 1 | — | 0020-helpers.js |
| loadManual | 395 | 11 | — | 0020-helpers.js |
| openManualWeb | 407 | 4 | — | 0020-helpers.js |
| openManual | 412 | 13 | — | 0020-helpers.js |
| renderManual | 425 | 32 | — | 0020-helpers.js |
| manualGo | 457 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 557 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 737 | 1 | — | 0040-settings.js |
| clampText | 738 | 1 | — | 0040-settings.js |
| textFactor | 739 | 1 | — | 0040-settings.js |
| textScale | 740 | 1 | — | 0040-settings.js |
| histScale | 741 | 1 | — | 0040-settings.js |
| wrapMode | 749 | 1 | — | 0040-settings.js |
| wrapChars | 750 | 1 | — | 0040-settings.js |
| applyWrap | 751 | 5 | — | 0040-settings.js |
| applyTextSize | 760 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 776 | 5 | refitT | 0040-settings.js |
| setTextFactor | 783 | 8 | — | 0040-settings.js |
| saveSettings | 841 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 861 | 4 | — | 0050-number-format.js |
| localeFormat | 868 | 11 | — | 0050-number-format.js |
| groupLike | 886 | 14 | — | 0050-number-format.js |
| applyNumFmt | 901 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 933 | 14 | — | 0050-number-format.js |
| isDigit | 947 | 1 | — | 0050-number-format.js |
| ungroupDots | 953 | 5 | — | 0050-number-format.js |
| toInternal | 958 | 10 | — | 0050-number-format.js |
| basedPoint | 969 | 1 | — | 0050-number-format.js |
| toDisplay | 971 | 8 | — | 0050-number-format.js |
| mathSource | 996 | 13 | — | 0050-number-format.js |
| commaMath | 1010 | 17 | — | 0050-number-format.js |
| decSign | 1028 | 1 | — | 0050-number-format.js |
| digitSpaces | 1040 | 22 | — | 0050-number-format.js |
| groupedRun | 1065 | 11 | — | 0050-number-format.js |
| barsProblem | 1079 | 5 | — | 0050-number-format.js |
| formatProblem | 1085 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1131 | 8 | — | 0060-pro.js |
| proOffered | 1139 | 1 | — | 0060-pro.js |
| hasPro | 1140 | 1 | — | 0060-pro.js |
| proGate | 1211 | 6 | — | 0060-pro.js |
| maxPrecision | 1217 | 1 | — | 0060-pro.js |
| try3dLeft | 1227 | 4 | — | 0060-pro.js |
| can3d | 1231 | 1 | — | 0060-pro.js |
| may3d | 1233 | 1 | — | 0060-pro.js |
| open3dOk | 1235 | 6 | — | 0060-pro.js |
| startTry3d | 1241 | 6 | — | 0060-pro.js |
| endTry3d | 1248 | 7 | — | 0060-pro.js |
| showTry3d | 1255 | 1 | — | 0060-pro.js |
| trycadLeft | 1260 | 1 | — | 0060-pro.js |
| trycadMark | 1264 | 1 | — | 0060-pro.js |
| trycadWasOn | 1265 | 1 | — | 0060-pro.js |
| cadOk | 1266 | 12 | — | 0060-pro.js |
| endTrycad | 1278 | 6 | — | 0060-pro.js |
| left3d | 1286 | 6 | — | 0060-pro.js |
| reviewApi | 1316 | 4 | — | 0060-pro.js |
| reviewRec | 1320 | 1 | — | 0060-pro.js |
| installTime | 1328 | 6 | — | 0060-pro.js |
| reviewWhy | 1335 | 22 | — | 0060-pro.js |
| reviewMoment | 1358 | 6 | — | 0060-pro.js |
| askReview | 1364 | 6 | — | 0060-pro.js |
| reviewNote | 1370 | 1 | — | 0060-pro.js |
| noteUse | 1376 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1381 | 9 | — | 0060-pro.js |
| reviewDone | 1391 | 7 | — | 0060-pro.js |
| decimalsOnly | 1405 | 1 | — | 0060-pro.js |
| optsFor | 1406 | 4 | — | 0060-pro.js |
| addNotes | 1413 | 4 | — | 0060-pro.js |
| exactBeside | 1420 | 4 | — | 0060-pro.js |
| plainerForms | 1424 | 17 | — | 0060-pro.js |
| engineOpts | 1441 | 7 | — | 0060-pro.js |
| timeLimit | 1471 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1489 | 14 | — | 0070-history.js |
| histLineCheck | 1529 | 16 | — | 0070-history.js |
| validAnsNo | 1545 | 1 | — | 0070-history.js |
| histNoOf | 1563 | 1 | — | 0070-history.js |
| numberLines | 1566 | 6 | histNo | 0070-history.js |
| ansSkip | 1580 | 1 | — | 0070-history.js |
| setAnsNos | 1589 | 4 | ansNos | 0070-history.js |
| ansOf | 1595 | 13 | — | 0070-history.js |
| ansFollowHistory | 1610 | 12 | — | 0070-history.js |
| ansNowIndex | 1623 | 6 | — | 0070-history.js |
| toAsk | 1644 | 1 | — | 0070-history.js |
| askUses | 1645 | 16 | — | 0070-history.js |
| saveHistoryNow | 1662 | 1 | — | 0070-history.js |
| trimHistory | 1665 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1724 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1730 | 1 | — | 0080-elements-1.js |
| histUser | 1731 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1732 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1758 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1773 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1784 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1806 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1812 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1831 | 1 | — | 0080-elements-1.js |
| pinchApply | 1834 | 9 | — | 0080-elements-1.js |
| freezeLong | 1847 | 9 | — | 0080-elements-1.js |
| thawLong | 1856 | 1 | — | 0080-elements-1.js |
| bindPinch | 1857 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1967 | 1 | — | 0080-elements-1.js |
| makeKey | 2006 | 44 | — | 0080-elements-1.js |
| bindPress | 2053 | 26 | — | 0080-elements-1.js |
| openVarPop | 2082 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2096 | 1 | — | 0080-elements-1.js |
| symPage | 2100 | 23 | — | 0080-elements-1.js |
| symFields | 2124 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2141 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2189 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2212 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2213 | 12 | — | 0080-elements-1.js |
| foldKeys | 2232 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2248 | 35 | — | 0080-elements-1.js |
| setPage | 2283 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2296 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2309 | 9 | — | 0080-elements-1.js |
| progOn | 2329 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2330 | 4 | — | 0080-elements-1.js |
| progType | 2335 | 7 | — | 0080-elements-1.js |
| progInt | 2343 | 5 | — | 0080-elements-1.js |
| progParts | 2348 | 11 | — | 0080-elements-1.js |
| progBand | 2360 | 10 | progEl | 0080-elements-1.js |
| progSave | 2370 | 1 | — | 0080-elements-1.js |
| rpnClean | 2386 | 9 | — | 0080-elements-1.js |
| rpnItem | 2396 | 8 | — | 0080-elements-1.js |
| rpnLine | 2405 | 1 | — | 0080-elements-1.js |
| rpnFill | 2407 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2414 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2421 | 1 | — | 0080-elements-1.js |
| rpnSave | 2423 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2424 | 1 | — | 0080-elements-1.js |
| rpnKey | 2428 | 7 | — | 0080-elements-1.js |
| rpnArg | 2438 | 14 | — | 0080-elements-1.js |
| rpnWork | 2455 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2465 | 1 | — | 0080-elements-1.js |
| rpnTake | 2466 | 15 | — | 0080-elements-1.js |
| rpnOp | 2481 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2506 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2517 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2528 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2534 | 7 | — | 0080-elements-1.js |
| rpnShown | 2545 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2558 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2589 | 6 | — | 0080-elements-1.js |
| progRefresh | 2596 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2601 | 37 | — | 0080-elements-1.js |
| offerUndo | 2647 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2652 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2670 | 8 | — | 0080-elements-1.js |
| tgt | 2682 | 1 | — | 0080-elements-1.js |
| targetChanged | 2683 | 1 | — | 0080-elements-1.js |
| boxSelected | 2685 | 1 | — | 0080-elements-1.js |
| insert | 2686 | 32 | — | 0080-elements-1.js |
| naturalKey | 2723 | 17 | — | 0080-elements-1.js |
| naturalMove | 2742 | 11 | — | 0080-elements-1.js |
| mlOn | 2760 | 1 | — | 0080-elements-1.js |
| mlSetup | 2771 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2800 | 1 | — | 0080-elements-1.js |
| mlFromField | 2803 | 12 | — | 0080-elements-1.js |
| mlChanged | 2816 | 12 | — | 0080-elements-1.js |
| mlWords | 2829 | 5 | — | 0080-elements-1.js |
| mlTeX | 2839 | 15 | — | 0080-elements-1.js |
| mlInsert | 2855 | 11 | — | 0080-elements-1.js |
| mlAction | 2867 | 9 | — | 0080-elements-1.js |
| action | 2876 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2966 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3084 | 14 | — | 0080-elements-1.js |
| autosize | 3098 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3120 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3127 | 15 | — | 0080-elements-1.js |
| revealX | 3142 | 15 | — | 0080-elements-1.js |
| focusExpr | 3157 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3175 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3208 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3224 | 7 | — | 0090-elements-2.js |
| normalizeField | 3231 | 7 | — | 0090-elements-2.js |
| noteField | 3248 | 9 | — | 0090-elements-2.js |
| stepField | 3257 | 13 | — | 0090-elements-2.js |
| syncTyping | 3272 | 1 | — | 0090-elements-2.js |
| exprChanged | 3273 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3294 | 1 | — | 0090-elements-2.js |
| asRead | 3295 | 1 | — | 0090-elements-2.js |
| treeProblem | 3297 | 16 | — | 0090-elements-2.js |
| isOpen | 3314 | 1 | — | 0090-elements-2.js |
| updateMathView | 3318 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3348 | 8 | — | 0090-elements-2.js |
| mathMarks | 3359 | 9 | — | 0090-elements-2.js |
| naturalSource | 3371 | 8 | — | 0090-elements-2.js |
| revealAt | 3379 | 10 | — | 0090-elements-2.js |
| revealIn | 3390 | 5 | — | 0090-elements-2.js |
| inputNotes | 3427 | 74 | — | 0090-elements-2.js |
| withNotes | 3503 | 10 | — | 0090-elements-2.js |
| previewFor | 3515 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3540 | 9 | — | 0090-elements-2.js |
| previewRefs | 3552 | 9 | — | 0090-elements-2.js |
| runPreview | 3561 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3598 | 16 | — | 0090-elements-2.js |
| shownText | 3615 | 6 | — | 0090-elements-2.js |
| displayResult | 3621 | 6 | — | 0090-elements-2.js |
| copyResultText | 3629 | 5 | — | 0090-elements-2.js |
| latexOf | 3637 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3671 | 20 | — | 0090-elements-2.js |
| ungroupText | 3693 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3699 | 4 | — | 0090-elements-2.js |
| resultText | 3703 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3714 | 40 | — | 0090-elements-2.js |
| supText | 3767 | 1 | — | 0090-elements-2.js |
| topApprox | 3769 | 13 | — | 0090-elements-2.js |
| resultLines | 3783 | 7 | — | 0090-elements-2.js |
| hasUnits | 3791 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3797 | 7 | — | 0090-elements-2.js |
| numberNodes | 3807 | 41 | — | 0090-elements-2.js |
| plainInto | 3849 | 14 | — | 0090-elements-2.js |
| groupText | 3869 | 14 | — | 0090-elements-2.js |
| mathWords | 3887 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3951 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3982 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4019 | 7 | — | 0090-elements-2.js |
| showResult | 4026 | 20 | — | 0090-elements-2.js |
| showReply | 4046 | 1 | — | 0090-elements-2.js |
| fitLines | 4049 | 27 | — | 0090-elements-2.js |
| isMathWord | 4079 | 1 | — | 0090-elements-2.js |
| mathResult | 4082 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4222 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4223 | 6 | — | 0090-elements-2.js |
| localMessage | 4229 | 13 | — | 0090-elements-2.js |
| sayable | 4250 | 1 | — | 0090-elements-2.js |
| POLE | 4251 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4252 | 1 | — | 0090-elements-2.js |
| typedCall | 4254 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4258 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4269 | 1 | — | 0100-giac-1.js |
| casKind | 4273 | 4 | — | 0100-giac-1.js |
| lateReply | 4277 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4279 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4290 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4291 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4301 | 7 | — | 0100-giac-1.js |
| casHint | 4309 | 13 | — | 0100-giac-1.js |
| casLoad | 4325 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4329 | 9 | — | 0100-giac-1.js |
| casFailText | 4340 | 1 | — | 0100-giac-1.js |
| casPlain | 4347 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4348 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4353 | 6 | — | 0100-giac-1.js |
| casSame | 4361 | 5 | — | 0100-giac-1.js |
| casNum | 4382 | 7 | — | 0100-giac-1.js |
| casClose | 4391 | 4 | — | 0100-giac-1.js |
| ckVerdict | 4395 | 1 | — | 0100-giac-1.js |
| listOf | 4396 | 1 | — | 0100-giac-1.js |
| casCheck | 4397 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4504 | 4 | — | 0100-giac-1.js |
| casDefinite | 4513 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4565 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4595 | 21 | — | 0100-giac-1.js |
| topSplit | 4617 | 9 | — | 0100-giac-1.js |
| casAngled | 4631 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4637 | 12 | — | 0100-giac-1.js |
| casSigned | 4652 | 9 | — | 0100-giac-1.js |
| casTry | 4661 | 132 | casUsed | 0100-giac-1.js |
| withGiac | 4798 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4819 | 57 | — | 0100-giac-1.js |
| whyNone | 4877 | 6 | — | 0100-giac-1.js |
| topArgs | 4884 | 10 | — | 0100-giac-1.js |
| orderNote | 4898 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4901 | 1 | — | 0100-giac-1.js |
| engineForm | 4902 | 1 | — | 0100-giac-1.js |
| exactAgain | 4913 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4924 | 32 | — | 0100-giac-1.js |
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
| commitWork | 5158 | 254 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5427 | 1 | — | 0100-giac-1.js |
| keptStale | 5428 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5430 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5434 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5441 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5485 | 19 | — | 0100-giac-1.js |
| releaseKept | 5506 | 31 | kept | 0100-giac-1.js |
| keptCut | 5543 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5591 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5615 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5625 | 16 | — | 0100-giac-1.js |
| definitionMade | 5641 | 30 | — | 0100-giac-1.js |
| setInput | 5671 | 9 | — | 0100-giac-1.js |
| hasAns | 5686 | 1 | — | 0110-giac-2.js |
| ansResolved | 5687 | 13 | — | 0110-giac-2.js |
| ansAgain | 5705 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5729 | 7 | — | 0110-giac-2.js |
| announce | 5761 | 7 | — | 0110-giac-2.js |
| formBoxes | 5794 | 1 | — | 0110-giac-2.js |
| cfRow | 5796 | 1 | — | 0110-giac-2.js |
| cfCol | 5797 | 1 | — | 0110-giac-2.js |
| cfOp | 5798 | 1 | — | 0110-giac-2.js |
| cfBig | 5799 | 1 | — | 0110-giac-2.js |
| cfT | 5800 | 1 | — | 0110-giac-2.js |
| cfLbl | 5801 | 1 | — | 0110-giac-2.js |
| textWidth | 5901 | 1 | — | 0110-giac-2.js |
| cfTeX | 5903 | 1 | — | 0110-giac-2.js |
| renderTeX | 5904 | 4 | — | 0110-giac-2.js |
| scanBox | 5912 | 11 | — | 0110-giac-2.js |
| boxText | 5924 | 5 | — | 0110-giac-2.js |
| isName | 5929 | 1 | — | 0110-giac-2.js |
| asUnknown | 5932 | 5 | — | 0110-giac-2.js |
| formUnknown | 5940 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5942 | 9 | — | 0110-giac-2.js |
| formVar | 5952 | 5 | — | 0110-giac-2.js |
| formValue | 5957 | 10 | — | 0110-giac-2.js |
| eqNames | 5968 | 4 | — | 0110-giac-2.js |
| countEq | 5972 | 1 | — | 0110-giac-2.js |
| formProblems | 5974 | 36 | — | 0110-giac-2.js |
| formMissing | 6011 | 9 | — | 0110-giac-2.js |
| openForm | 6021 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6144 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6206 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6230 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6280 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6284 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6319 | 7 | — | 0110-giac-2.js |
| showCellPos | 6326 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6331 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6359 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6369 | 1 | — | 0110-giac-2.js |
| buildEquations | 6370 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6404 | 2 | — | 0110-giac-2.js |
| removeEquation | 6406 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6417 | 6 | — | 0110-giac-2.js |
| eqSide | 6424 | 5 | — | 0110-giac-2.js |
| solveExpr | 6429 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6443 | 4 | — | 0110-giac-2.js |
| closeForm | 6447 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6459 | 4 | — | 0110-giac-2.js |
| focusBox | 6466 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6475 | 11 | — | 0110-giac-2.js |
| formEnter | 6489 | 17 | — | 0110-giac-2.js |
| formChanged | 6506 | 68 | — | 0110-giac-2.js |
| revealResult | 6578 | 14 | — | 0110-giac-2.js |
| formInsert | 6593 | 17 | — | 0110-giac-2.js |
| formCalculate | 6610 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6643 | 8 | — | 0110-giac-2.js |
| formRestore | 6651 | 8 | — | 0110-giac-2.js |
| formRemember | 6660 | 19 | — | 0110-giac-2.js |
| keepDraft | 6682 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6687 | 5 | — | 0110-giac-2.js |
| formStep | 6693 | 14 | — | 0110-giac-2.js |
| formClear | 6707 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6718 | 23 | — | 0110-giac-2.js |
| matrixCells | 6742 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6752 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6765 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6782 | 11 | — | 0110-giac-2.js |
| pasteValue | 6795 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6803 | 10 | — | 0110-giac-2.js |
| pastedValues | 6814 | 12 | — | 0110-giac-2.js |
| pasteText | 6828 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6834 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6901 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6910 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6939 | 27 | — | 0110-giac-2.js |
| parseBlock | 6966 | 17 | — | 0110-giac-2.js |
| formPaste | 6983 | 42 | — | 0110-giac-2.js |
| splitTop | 7027 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7038 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7081 | 9 | — | 0110-giac-2.js |
| hasX | 7096 | 1 | — | 0110-giac-2.js |
| r6 | 7097 | 1 | — | 0110-giac-2.js |
| eqVars | 7098 | 4 | — | 0110-giac-2.js |
| formGraphable | 7102 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7122 | 12 | — | 0110-giac-2.js |
| around | 7134 | 1 | — | 0110-giac-2.js |
| pairText | 7135 | 1 | — | 0110-giac-2.js |
| formGraph | 7136 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7220 | 11 | — | 0120-giac-3.js |
| plotSystem | 7232 | 15 | — | 0120-giac-3.js |
| matrixRows | 7258 | 15 | — | 0120-giac-3.js |
| graphRoute | 7273 | 32 | — | 0120-giac-3.js |
| graphOf | 7305 | 23 | — | 0120-giac-3.js |
| graphLabel | 7329 | 2 | — | 0120-giac-3.js |
| plottable | 7336 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7345 | 1 | — | 0120-giac-3.js |
| beforeClose | 7347 | 4 | — | 0120-giac-3.js |
| selectBox | 7353 | 17 | — | 0120-giac-3.js |
| firstPart | 7372 | 5 | — | 0120-giac-3.js |
| referenceParts | 7390 | 1 | — | 0120-giac-3.js |
| referenceText | 7391 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7392 | 1 | — | 0120-giac-3.js |
| lineRefs | 7394 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7395 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7417 | 16 | — | 0120-giac-3.js |
| rowValue | 7463 | 7 | — | 0120-giac-3.js |
| insertText | 7473 | 8 | — | 0120-giac-3.js |
| wrapValue | 7481 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7495 | 7 | — | 0120-giac-3.js |
| roundHowText | 7503 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7509 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7534 | 4 | — | 0120-giac-3.js |
| wideDec | 7541 | 1 | — | 0120-giac-3.js |
| withZeros | 7543 | 5 | — | 0120-giac-3.js |
| sureZeros | 7549 | 11 | — | 0120-giac-3.js |
| halfUlp | 7561 | 6 | — | 0120-giac-3.js |
| unwrapped | 7574 | 1 | — | 0120-giac-3.js |
| keptValue | 7575 | 7 | — | 0120-giac-3.js |
| applyUnc | 7584 | 12 | — | 0120-giac-3.js |
| settlePM | 7600 | 1 | — | 0120-giac-3.js |
| settleUnc | 7605 | 22 | — | 0120-giac-3.js |
| pmRight | 7644 | 1 | — | 0120-giac-3.js |
| lossKind | 7645 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7660 | 1 | — | 0120-giac-3.js |
| lossFound | 7663 | 18 | — | 0120-giac-3.js |
| settleLoss | 7683 | 31 | — | 0120-giac-3.js |
| lossPreview | 7716 | 6 | — | 0120-giac-3.js |
| decParts | 7724 | 6 | — | 0120-giac-3.js |
| sigDigits | 7731 | 1 | — | 0120-giac-3.js |
| roundSig | 7733 | 12 | — | 0120-giac-3.js |
| decAgree | 7746 | 7 | — | 0120-giac-3.js |
| curPrecision | 7754 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7758 | 1 | — | 0120-giac-3.js |
| ansBack | 7774 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7792 | 1 | — | 0120-giac-3.js |
| bigGet | 7798 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7801 | 1 | — | 0120-giac-3.js |
| bigTried | 7802 | 1 | — | 0120-giac-3.js |
| hpGet | 7803 | 1 | — | 0120-giac-3.js |
| selUnc | 7807 | 5 | — | 0120-giac-3.js |
| lineUsable | 7813 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7815 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7819 | 5 | — | 0120-giac-3.js |
| refApprox | 7825 | 12 | — | 0120-giac-3.js |
| refineRefs | 7841 | 31 | — | 0120-giac-3.js |
| askExact | 7878 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7886 | 10 | — | 0120-giac-3.js |
| knowSure | 7898 | 26 | — | 0120-giac-3.js |
| sureRefs | 7925 | 1 | — | 0120-giac-3.js |
| lineAgain | 7931 | 1 | — | 0120-giac-3.js |
| ungrouped | 7932 | 1 | — | 0120-giac-3.js |
| bigExact | 7933 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7975 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7987 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7993 | 4 | — | 0120-giac-3.js |
| insertResult | 7998 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8036 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8045 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8047 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8053 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8054 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8062 | 1 | — | 0120-giac-3.js |
| renderHistory | 8070 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8109 | 4 | — | 0120-giac-3.js |
| drawOlder | 8113 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8128 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8132 | 12 | — | 0120-giac-3.js |
| historyItem | 8145 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8208 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8234 | 16 | — | 0120-giac-3.js |
| oneItems | 8256 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8257 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8258 | 11 | — | 0120-giac-3.js |
| oneLines | 8269 | 14 | — | 0120-giac-3.js |
| edgeFade | 8285 | 6 | — | 0120-giac-3.js |
| fadeSel | 8295 | 1 | — | 0120-giac-3.js |
| fadesIn | 8296 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8309 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8318 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8344 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8395 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8396 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8404 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8438 | 92 | — | 0120-giac-3.js |
| functionOfX | 8533 | 8 | — | 0120-giac-3.js |
| outerParens | 8542 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8561 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8620 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8630 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8640 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8653 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8657 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8669 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8671 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8684 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8687 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8707 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8713 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8714 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8721 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8751 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8752 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8756 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8774 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8892 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8939 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9125 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9187 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9219 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9240 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10354 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10368 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10371 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10377 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10378 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10395 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10399 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10400 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10412 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10422 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10484 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10524 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10653 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10695 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10702 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10703 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10715 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10716 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10717 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10718 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10724 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10750 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10758 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10824 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10866 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10875 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10884 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10893 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10903 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10917 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10933 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10938 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10950 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10951 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10953 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10956 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10962 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10974 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10975 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10977 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10986 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11001 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11012 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11013 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11030 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11046 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11061 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11075 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11076 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11078 | 41 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11124 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11142 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11150 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11171 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11172 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11183 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11196 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11230 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11244 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11398 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11407 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11425 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11434 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11455 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11461 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11482 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11488 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11498 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11513 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11545 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11550 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11589 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11618 | 17 | — | 0150-a-line-of-the.js |
| panel | 11637 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11682 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11751 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11759 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11780 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11785 | 14 | — | 0160-examples.js |
| runStarter | 11799 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11809 | 1 | — | 0160-examples.js |
| useExample | 11951 | 5 | — | 0160-examples.js |
| openExamples | 11956 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11990 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12025 | 7 | — | 0170-catalogs.js |
| catName | 12069 | 1 | — | 0170-catalogs.js |
| openCatalog | 12188 | 73 | — | 0170-catalogs.js |
| catalogRow | 12261 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12295 | 11 | — | 0170-catalogs.js |
| useItem | 12306 | 5 | — | 0170-catalogs.js |
| unitText | 12348 | 5 | — | 0170-catalogs.js |
| loadSugData | 12353 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12360 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12388 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12404 | 15 | — | 0170-catalogs.js |
| unitsIn | 12421 | 14 | — | 0170-catalogs.js |
| unitNote | 12435 | 1 | — | 0170-catalogs.js |
| conversionChips | 12470 | 13 | — | 0170-catalogs.js |
| nameChips | 12485 | 40 | — | 0170-catalogs.js |
| unitCategory | 12526 | 4 | — | 0170-catalogs.js |
| showSuggest | 12530 | 11 | — | 0170-catalogs.js |
| applySuggest | 12542 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12563 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12605 | 62 | — | 0170-catalogs.js |
| argContext | 12672 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12690 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12726 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12754 | 1 | — | 0180-plot.js |
| topParts | 12756 | 12 | — | 0180-plot.js |
| topEquals | 12769 | 9 | — | 0180-plot.js |
| lineItems | 12781 | 28 | — | 0180-plot.js |
| equal2dKey | 12813 | 1 | — | 0180-plot.js |
| equal2dFor | 12814 | 9 | — | 0180-plot.js |
| plotItems | 12823 | 7 | — | 0180-plot.js |
| itemDefines | 12833 | 1 | — | 0180-plot.js |
| boxKind | 12847 | 1 | — | 0180-plot.js |
| tRange | 12849 | 1 | — | 0180-plot.js |
| sampleCurve | 12851 | 27 | — | 0180-plot.js |
| marchCells | 12880 | 48 | — | 0180-plot.js |
| gridAxis | 12928 | 1 | — | 0180-plot.js |
| computeImplicit | 12930 | 50 | — | 0180-plot.js |
| implicitWindow | 12981 | 8 | — | 0180-plot.js |
| shownExpr | 12992 | 1 | — | 0180-plot.js |
| setItems | 12993 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13033 | 1 | — | 0190-sliders.js |
| sliderLetters | 13035 | 10 | — | 0190-sliders.js |
| withSliders | 13046 | 7 | — | 0190-sliders.js |
| sliderOf | 13056 | 9 | — | 0190-sliders.js |
| sliderSet | 13065 | 5 | — | 0190-sliders.js |
| sliderValues | 13070 | 5 | — | 0190-sliders.js |
| sliderShown | 13075 | 1 | — | 0190-sliders.js |
| sliderBox | 13078 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13206 | 22 | — | 0190-sliders.js |
| sliderGif | 13230 | 39 | — | 0190-sliders.js |
| frameWithBand | 13270 | 12 | — | 0190-sliders.js |
| closedCurve | 13284 | 6 | — | 0190-sliders.js |
| selfCrossings | 13296 | 35 | — | 0190-sliders.js |
| crossesItself | 13331 | 38 | — | 0190-sliders.js |
| overlapShare | 13372 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13408 | 1 | — | 0190-sliders.js |
| curveValue | 13409 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13425 | 23 | — | 0190-sliders.js |
| computeCurves | 13448 | 12 | — | 0190-sliders.js |
| curvesBox | 13461 | 8 | — | 0190-sliders.js |
| drawCurves | 13469 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13489 | 10 | — | 0190-sliders.js |
| openPlot | 13499 | 204 | — | 0190-sliders.js |
| openPlotWith | 13711 | 30 | — | 0190-sliders.js |
| askEngine | 13746 | 4 | — | 0190-sliders.js |
| askNumber | 13755 | 4 | — | 0190-sliders.js |
| askText | 13761 | 1 | — | 0190-sliders.js |
| withoutC | 13765 | 8 | — | 0190-sliders.js |
| applyPending | 13774 | 45 | — | 0190-sliders.js |
| compute | 13819 | 98 | — | 0190-sliders.js |
| autoView | 13917 | 50 | — | 0190-sliders.js |
| ctlRoom | 13968 | 4 | — | 0190-sliders.js |
| withoutRoom | 13973 | 5 | — | 0190-sliders.js |
| gifRoom | 13979 | 5 | — | 0190-sliders.js |
| niceStep | 13984 | 6 | — | 0190-sliders.js |
| engineNum | 13991 | 3 | — | 0190-sliders.js |
| fmt | 13995 | 7 | — | 0190-sliders.js |
| gridValues | 14004 | 8 | — | 0190-sliders.js |
| viewOk | 14013 | 4 | — | 0190-sliders.js |
| draw | 14017 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14128 | 27 | — | 0190-sliders.js |
| shortValue | 14157 | 10 | — | 0190-sliders.js |
| zoom | 14167 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14198 | 134 | — | 0190-sliders.js |
| showPoint | 14332 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14358 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14406 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14407 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14412 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14428 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14432 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14433 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14448 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14477 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14487 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14508 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14560 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14564 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14565 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14567 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14571 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14582 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14593 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14603 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14629 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14645 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14666 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14673 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14680 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14699 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14717 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14719 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14732 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14759 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14761 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14766 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14779 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14787 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14789 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14809 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14832 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14838 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14845 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14864 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14895 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14907 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14920 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14922 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14927 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14933 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14934 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14936 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14937 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14944 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14955 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14983 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15051 | 62 | — | 0230-area.js |
| syncAreaBox | 15114 | 8 | — | 0230-area.js |
| setAreaOpen | 15124 | 11 | — | 0230-area.js |
| revToggled | 15137 | 11 | — | 0230-area.js |
| revFailed | 15156 | 6 | — | 0230-area.js |
| revLit | 15162 | 1 | — | 0230-area.js |
| revTo3d | 15163 | 25 | — | 0230-area.js |
| revHint | 15190 | 13 | — | 0230-area.js |
| revReady | 15205 | 7 | — | 0230-area.js |
| buildShapes | 15216 | 27 | — | 0230-area.js |
| buildShapes2d | 15243 | 1 | — | 0230-area.js |
| drawShape2d | 15246 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15258 | 23 | — | 0230-area.js |
| areaG | 15281 | 1 | — | 0230-area.js |
| areaTyped | 15285 | 1 | — | 0230-area.js |
| areaPairChanged | 15286 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15358 | 16 | — | 0230-area.js |
| findCrossings | 15378 | 35 | — | 0230-area.js |
| crossingsOver | 15416 | 12 | — | 0230-area.js |
| niceNumber | 15430 | 14 | — | 0230-area.js |
| short | 15444 | 1 | — | 0230-area.js |
| numberPart | 15446 | 4 | — | 0230-area.js |
| splitRoots | 15451 | 8 | — | 0230-area.js |
| computeArea | 15462 | 11 | — | 0230-area.js |
| areaKey | 15474 | 4 | — | 0230-area.js |
| showAreaMode | 15478 | 7 | — | 0230-area.js |
| setAreaMode | 15485 | 11 | — | 0230-area.js |
| revealArea | 15497 | 9 | — | 0230-area.js |
| computeAreaOnly | 15507 | 75 | — | 0230-area.js |
| seriesY | 15584 | 11 | — | 0230-area.js |
| drawArea | 15595 | 88 | — | 0230-area.js |
| fmtK | 15684 | 5 | — | 0230-area.js |
| revState | 15690 | 4 | — | 0230-area.js |
| revUndoable | 15694 | 12 | — | 0230-area.js |
| revRestore | 15706 | 7 | — | 0230-area.js |
| revOpen | 15714 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15733 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15734 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15736 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15741 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15753 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15756 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15771 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15805 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15812 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15820 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15841 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15851 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15855 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15910 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15912 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16050 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16077 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16159 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16303 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16335 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16348 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16364 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16365 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16367 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16379 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16392 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16399 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16403 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16414 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16620 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16637 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16802 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16820 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16823 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16847 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16867 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16874 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16899 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16912 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16978 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17091 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17126 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17139 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17169 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17191 | 1 | — | 0260-volume.js |
| shapeTo3d | 17193 | 7 | — | 0260-volume.js |
| buildVolume3d | 17200 | 143 | — | 0260-volume.js |
| volumeAuto | 17345 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17357 | 6 | — | 0260-volume.js |
| drawSphere | 17365 | 26 | — | 0260-volume.js |
| clearVolume | 17392 | 8 | — | 0260-volume.js |
| setVolumeShade | 17402 | 15 | — | 0260-volume.js |
| solidNow | 17425 | 7 | — | 0260-volume.js |
| showSolidValues | 17432 | 17 | — | 0260-volume.js |
| solidRefresh | 17450 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17455 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17462 | 30 | — | 0260-volume.js |
| volumeSetup | 17493 | 10 | — | 0260-volume.js |
| realRegion | 17513 | 10 | — | 0260-volume.js |
| findRealRegion | 17523 | 58 | — | 0260-volume.js |
| signChanges | 17582 | 9 | — | 0260-volume.js |
| polar | 17591 | 1 | — | 0260-volume.js |
| regionExpr | 17594 | 6 | — | 0260-volume.js |
| regionNumeric | 17602 | 10 | — | 0260-volume.js |
| regionDigits | 17613 | 1 | — | 0260-volume.js |
| regionExact | 17619 | 1 | — | 0260-volume.js |
| regionIntegral | 17622 | 9 | — | 0260-volume.js |
| aboutValue | 17632 | 1 | — | 0260-volume.js |
| computeVolume | 17635 | 32 | — | 0260-volume.js |
| encOffer | 17670 | 9 | — | 0260-volume.js |
| computeSurface | 17681 | 64 | — | 0260-volume.js |
| encD | 17768 | 1 | — | 0260-volume.js |
| encGrid | 17770 | 5 | — | 0260-volume.js |
| encParts | 17776 | 22 | — | 0260-volume.js |
| encEdge | 17800 | 14 | — | 0260-volume.js |
| nearSimples | 17815 | 12 | — | 0260-volume.js |
| nearSimple | 17827 | 1 | — | 0260-volume.js |
| shiftSq | 17829 | 1 | — | 0260-volume.js |
| encValues | 17831 | 1 | — | 0260-volume.js |
| encRound | 17833 | 39 | — | 0260-volume.js |
| encRect | 17874 | 33 | — | 0260-volume.js |
| encSum | 17909 | 28 | — | 0260-volume.js |
| encNumeric | 17939 | 6 | — | 0260-volume.js |
| encText | 17946 | 12 | — | 0260-volume.js |
| encExpr | 17960 | 13 | — | 0260-volume.js |
| encIntegral | 17975 | 20 | — | 0260-volume.js |
| encRegion | 17998 | 34 | — | 0260-volume.js |
| computeEnclosed | 18033 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18123 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18124 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18137 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18149 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18170 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18172 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18272 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18345 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18362 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18362 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18364 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18371 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18386 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18394 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18400 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18434 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18444 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18456 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18540 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18546 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18555 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18627 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18629 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18638 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18663 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18694 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18760 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18780 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18793 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18804 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18805 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18811 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18861 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18862 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18868 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18892 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18901 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18932 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18939 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18942 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18949 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18967 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18971 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18995 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19002 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19007 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19008 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19192 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19205 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19255 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19263 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19279 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19313 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19331 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19332 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19339 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19345 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19357 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19362 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19377 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19396 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19417 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19467 | 10 | — | 0290-3d-plot-1.js |
| labText | 19478 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19481 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19482 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19493 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19508 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19513 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19532 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19547 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19576 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19578 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19580 | 1 | — | 0290-3d-plot-1.js |
| digits | 19582 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19592 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19596 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19603 | 29 | — | 0290-3d-plot-1.js |
| digText | 19633 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19642 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19644 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19646 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19650 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19662 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19742 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19751 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19767 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19774 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19947 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19974 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20003 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20024 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20036 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20049 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20062 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20120 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20123 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20152 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20230 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20261 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20302 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20347 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20354 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20360 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20369 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20374 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20380 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20381 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20382 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20386 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20387 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20388 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20396 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20448 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20472 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20529 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20559 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20590 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20614 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20621 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20676 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20683 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20894 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20913 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20956 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20959 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20960 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20962 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20966 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20972 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21087 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21136 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21156 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21291 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21304 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21361 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21482 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21647 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21690 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21890 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21911 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21913 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21924 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21943 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21974 | 1 | — | 0310-3d-plot-3.js |
| pp | 21976 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21979 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21986 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21996 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22003 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22041 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22081 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22089 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22096 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22126 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22128 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22135 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22152 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22166 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22241 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22356 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22426 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22455 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22508 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22533 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22592 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22604 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22856 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22860 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23643 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23656 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23677 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23708 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23928 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23929 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23931 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23940 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23941 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23943 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23946 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23947 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23953 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23964 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23965 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23978 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24011 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24025 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24045 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24068 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24092 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24113 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24128 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24148 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24174 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24184 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24208 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24221 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24247 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24784 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24790 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24792 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24811 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24869 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24873 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24879 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24887 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24899 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25103 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25106 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25109 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25110 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25111 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25137 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25144 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25156 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25165 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25185 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25208 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25214 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25218 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25237 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25275 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25319 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25353 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25355 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25356 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25362 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25364 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25376 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25389 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25401 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25412 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25431 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25444 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25466 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25473 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25485 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25490 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25535 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25563 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25578 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25615 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25683 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25903 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25928 | 14 | — | 0380-user-definitions.js |
| noteNames | 25943 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25959 | 27 | — | 0380-user-definitions.js |
| renameDef | 25990 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25999 | 1 | — | 0380-user-definitions.js |
| openDefs | 26000 | 147 | — | 0380-user-definitions.js |
| updateVarsBtn | 26148 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26156 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26175 | 9 | — | 0390-exchange-rates.js |
| openRates | 26184 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26218 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26228 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26229 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26238 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26249 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26259 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26303 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26324 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26336 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26349 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26362 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26363 | 28 | — | 0400-history-search-selection.js |
| selKey | 26396 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26397 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26421 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26446 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26454 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26483 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26491 | 12 | — | 0400-history-search-selection.js |
| selMore | 26503 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26576 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26581 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26593 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26594 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26610 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26619 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26644 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26669 | 12 | — | 0410-memory-keys.js |
| showMemory | 26681 | 6 | — | 0410-memory-keys.js |
| memOp | 26693 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26710 | 3 | — | 0410-memory-keys.js |
| memAdd | 26713 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26764 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26781 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26791 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26797 | 5 | — | 0420-what-is-new.js |
| closeNews | 26804 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26805 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26850 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26873 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26874 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26877 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26888 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26890 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26919 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26929 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26934 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26943 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26993 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26995 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27011 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27020 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27029 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27047 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27069 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27087 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27096 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27113 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27116 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27122 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27131 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27141 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27152 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27176 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27197 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27198 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27212 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27218 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27224 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27239 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27343 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27350 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27378 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27384 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27393 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27400 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27409 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27414 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27419 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27420 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27421 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27430 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27435 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27446 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27453 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27477 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27480 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27497 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27528 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27535 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27538 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27541 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27545 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27556 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27575 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27794 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27812 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27814 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27822 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27825 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27834 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27841 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27848 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27876 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27877 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27881 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27893 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27907 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27969 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28002 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 28093 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28106 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28139 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28202 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28204 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28240 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28250 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28252 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28252 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28271 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28273 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28286 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28292 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28295 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28296 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28300 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28361 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28371 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28381 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28484 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28559 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28609 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28682 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28722 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28727 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28733 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28791 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28798 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28800 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28820 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28821 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28822 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28824 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28827 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28828 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28874 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28889 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28893 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28899 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28905 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28951 | 1 | — | 0450-conversion.js |
| fuelFrom | 28952 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28955 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28974 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28976 | 5 | — | 0460-statistics-1.js |
| statNum | 28982 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28997 | 5 | — | 0460-statistics-1.js |
| statVal | 29006 | 4 | — | 0460-statistics-1.js |
| statPlain | 29018 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29029 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29041 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29053 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29066 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29073 | 4 | — | 0460-statistics-1.js |
| statMedian | 29083 | 1 | — | 0460-statistics-1.js |
| statSum | 29087 | 5 | — | 0460-statistics-1.js |
| statOne | 29093 | 17 | — | 0460-statistics-1.js |
| allSame | 29113 | 1 | — | 0460-statistics-1.js |
| statLine | 29116 | 17 | — | 0460-statistics-1.js |
| statR2 | 29135 | 10 | — | 0460-statistics-1.js |
| statModels | 29146 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29265 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29275 | 14 | — | 0460-statistics-1.js |
| slipKey | 29317 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29319 | 155 | — | 0460-statistics-1.js |
| importDecode | 29489 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29506 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29527 | 7 | — | 0460-statistics-1.js |
| importParse | 29535 | 33 | — | 0460-statistics-1.js |
| importFailText | 29568 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29579 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29594 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29669 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29693 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29699 | 2 | — | 0460-statistics-1.js |
| noteWord | 29703 | 1 | — | 0460-statistics-1.js |
| noteUses | 29705 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29719 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30395 | 9 | — | 0460-statistics-1.js |
| DISTS | 30405 | 7 | — | 0460-statistics-1.js |
| distCheck | 30414 | 7 | — | 0460-statistics-1.js |
| distPdf | 30422 | 14 | — | 0460-statistics-1.js |
| distMoments | 30457 | 7 | — | 0470-statistics-2.js |
| distRange | 30464 | 8 | — | 0470-statistics-2.js |
| distExpr | 30478 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30495 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30538 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30566 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30582 | 8 | — | 0470-statistics-2.js |
| tickNum | 30590 | 1 | — | 0470-statistics-2.js |
| binStep | 30594 | 10 | — | 0470-statistics-2.js |
| statPoly | 30605 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30626 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30628 | 1 | — | 0470-statistics-2.js |
| statsNow | 30634 | 1 | — | 0470-statistics-2.js |
| statsWith | 30641 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30653 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30676 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30690 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31428 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31815 | 1 | — | 0480-tools-1.js |
| toolMatches | 31816 | 6 | — | 0480-tools-1.js |
| toolTexts | 31827 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31840 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31849 | 4 | — | 0480-tools-1.js |
| toolMoment | 31858 | 1 | — | 0480-tools-1.js |
| toolCopy | 31859 | 1 | — | 0480-tools-1.js |
| toolKeep | 31860 | 1 | — | 0480-tools-1.js |
| toolMemo | 31862 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31863 | 1 | — | 0480-tools-1.js |
| itApi | 31864 | 8 | — | 0480-tools-1.js |
| loadCAD | 31873 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31879 | 4 | — | 0480-tools-1.js |
| cadApi | 31883 | 12 | — | 0480-tools-1.js |
| openCAD | 31895 | 4 | — | 0480-tools-1.js |
| pickCad | 31901 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31926 | 8 | — | 0480-tools-1.js |
| cadArrived | 31934 | 26 | — | 0480-tools-1.js |
| loadAR | 31961 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31964 | 4 | — | 0480-tools-1.js |
| arApi | 31970 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31977 | 3 | — | 0480-tools-1.js |
| loadTech | 31983 | 4 | — | 0480-tools-1.js |
| jsonOf | 31987 | 1 | — | 0480-tools-1.js |
| techApi | 31988 | 23 | — | 0480-tools-1.js |
| openTech | 32011 | 3 | — | 0480-tools-1.js |
| addToolLine | 32016 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32030 | 1 | — | 0480-tools-1.js |
| itKindOf | 32035 | 15 | — | 0480-tools-1.js |
| itWork | 32050 | 4 | — | 0480-tools-1.js |
| itPreview | 32055 | 8 | — | 0480-tools-1.js |
| itCommit | 32064 | 8 | — | 0480-tools-1.js |
| updateItBand | 32075 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32091 | 3 | — | 0480-tools-1.js |
| useTool | 32094 | 11 | — | 0480-tools-1.js |
| toolRow | 32105 | 5 | — | 0480-tools-1.js |
| openTools | 32110 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32176 | 2 | — | 0480-tools-1.js |
| PV | 32179 | 23 | — | 0480-tools-1.js |
| PHYS | 32204 | 144 | — | 0480-tools-1.js |
| sigDigits | 32349 | 8 | — | 0480-tools-1.js |
| sigRound | 32359 | 13 | — | 0480-tools-1.js |
| unitShow | 32373 | 1 | — | 0480-tools-1.js |
| supNum | 32374 | 1 | — | 0480-tools-1.js |
| unitDim | 32377 | 8 | — | 0480-tools-1.js |
| physValue | 32387 | 14 | — | 0480-tools-1.js |
| physParse | 32402 | 6 | — | 0480-tools-1.js |
| physSolve | 32409 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32450 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32651 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32652 | 1 | — | 0480-tools-1.js |
| prRng | 32655 | 5 | — | 0480-tools-1.js |
| prGcd | 32660 | 1 | — | 0480-tools-1.js |
| prQ | 32661 | 1 | — | 0480-tools-1.js |
| prQtext | 32662 | 1 | — | 0480-tools-1.js |
| prPoly | 32665 | 9 | — | 0480-tools-1.js |
| prMake | 32675 | 75 | — | 0480-tools-1.js |
| prSteps | 32751 | 1 | — | 0480-tools-1.js |
| prAsk | 32752 | 6 | — | 0480-tools-1.js |
| prAnswer | 32759 | 8 | — | 0480-tools-1.js |
| prParts | 32768 | 7 | — | 0480-tools-1.js |
| prJudge | 32776 | 23 | — | 0480-tools-1.js |
| prHint | 32800 | 11 | — | 0480-tools-1.js |
| prRedo | 32811 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32812 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32813 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32817 | 2 | — | 0480-tools-1.js |
| prIsIT | 32819 | 1 | — | 0480-tools-1.js |
| prSub | 32820 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32821 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32822 | 76 | — | 0480-tools-1.js |
| prAskIT | 32898 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32924 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32936 | 18 | — | 0480-tools-1.js |
| prHintIT | 32955 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32983 | 32 | — | 0480-tools-1.js |
| itGoName | 33131 | 6 | — | 0490-tools-2.js |
| itGo | 33137 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33142 | 23 | — | 0490-tools-2.js |
| openITIndex | 33165 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33179 | 13 | — | 0490-tools-2.js |
| prPrint | 33192 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33202 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33312 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33396 | 1 | — | 0490-tools-2.js |
| cardOf | 33405 | 1 | — | 0490-tools-2.js |
| levelName | 33406 | 1 | — | 0490-tools-2.js |
| openLearn | 33407 | 30 | — | 0490-tools-2.js |
| cardGraph | 33438 | 34 | — | 0490-tools-2.js |
| cardExample | 33476 | 18 | — | 0490-tools-2.js |
| cardSection | 33494 | 1 | — | 0490-tools-2.js |
| symLearned | 33511 | 1 | — | 0490-tools-2.js |
| symDictInto | 33512 | 26 | — | 0490-tools-2.js |
| symExample | 33542 | 7 | — | 0490-tools-2.js |
| symSlider | 33550 | 25 | — | 0490-tools-2.js |
| openSymCard | 33576 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33603 | 33 | — | 0490-tools-2.js |
| openCard | 33637 | 34 | — | 0490-tools-2.js |
| autoArgs | 33672 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33682 | 27 | — | 0490-tools-2.js |
| keyWhere | 33713 | 8 | — | 0490-tools-2.js |
| howShown | 33721 | 1 | — | 0490-tools-2.js |
| howGo | 33722 | 1 | — | 0490-tools-2.js |
| howRow | 33723 | 9 | — | 0490-tools-2.js |
| cardForLine | 33733 | 24 | — | 0490-tools-2.js |
| cardKeys | 33758 | 1 | — | 0490-tools-2.js |
| cardHow | 33763 | 7 | — | 0490-tools-2.js |
| lsE | 33771 | 1 | — | 0490-tools-2.js |
| lsS | 33772 | 1 | — | 0490-tools-2.js |
| ownText | 33774 | 1 | — | 0490-tools-2.js |
| lessonFill | 33785 | 10 | — | 0490-tools-2.js |
| prHow | 33797 | 1 | — | 0490-tools-2.js |
| unitSheet | 33800 | 10 | — | 0490-tools-2.js |
| newestLine | 33813 | 1 | — | 0490-tools-2.js |
| openToolId | 33814 | 1 | — | 0490-tools-2.js |
| open3dTry | 33815 | 7 | — | 0490-tools-2.js |
| needLine | 33822 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33823 | 36 | — | 0490-tools-2.js |
| openAppCard | 33859 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33878 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33883 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33891 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33903 | 8 | — | 0500-lists.js |
| openLists | 33911 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33921 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33988 | 2 | — | 0510-result-actions.js |
| copyActs | 33990 | 1 | — | 0510-result-actions.js |
| valueSheet | 33991 | 6 | — | 0510-result-actions.js |
| resultSheet | 34005 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34018 | 7 | — | 0510-result-actions.js |
| keepResult | 34032 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34205 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34410 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34447 | 11 | — | 0520-settings.js |
| fitBar | 34464 | 8 | — | 0520-settings.js |
| fitEntry | 34482 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34498 | 10 | — | 0520-settings.js |
| precisionSheet | 34509 | 14 | — | 0520-settings.js |
| cycle | 34523 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34549 | 5 | — | 0530-about.js |
| shareApp | 34555 | 6 | — | 0530-about.js |
| sendFeedback | 34563 | 9 | — | 0530-about.js |
| openAbout | 34572 | 51 | — | 0530-about.js |
| loadLicenses | 34624 | 10 | — | 0530-about.js |
| openLicenses | 34634 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34664 | 1 | — | 0540-pro.js |
| proPrompt | 34670 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34707 | 5 | — | 0540-pro.js |
| openTerms | 34715 | 1 | — | 0540-pro.js |
| cautionLine | 34721 | 4 | — | 0540-pro.js |
| joinSentences | 34726 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34731 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34743 | 1 | — | 0540-pro.js |
| PRO_LINE | 34745 | 24 | — | 0540-pro.js |
| PRO_INFO | 34770 | 32 | — | 0540-pro.js |
| proFeatures | 34806 | 7 | — | 0540-pro.js |
| proIco | 34836 | 6 | — | 0540-pro.js |
| freeFeatures | 34843 | 6 | — | 0540-pro.js |
| openPro | 34849 | 7 | — | 0540-pro.js |
| proStrip | 34860 | 18 | — | 0540-pro.js |
| fillPro | 34878 | 78 | — | 0540-pro.js |
| buyPro | 34956 | 4 | — | 0540-pro.js |
| restorePro | 34960 | 5 | — | 0540-pro.js |
| proChanged | 34966 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34982 | 30 | — | 0550-export.js |
| plainNumber | 35017 | 4 | — | 0550-export.js |
| clearHistImport | 35029 | 4 | histImport | 0550-export.js |
| importHistory | 35033 | 6 | histImport | 0550-export.js |
| csvContext | 35054 | 6 | — | 0550-export.js |
| readContext | 35060 | 13 | — | 0550-export.js |
| mapSnapshot | 35073 | 1 | — | 0550-export.js |
| fitFormOk | 35078 | 1 | — | 0550-export.js |
| histArith | 35084 | 28 | — | 0550-export.js |
| histValueOk | 35112 | 1 | — | 0550-export.js |
| histDec | 35120 | 1 | — | 0550-export.js |
| histKindCell | 35128 | 1 | — | 0550-export.js |
| histValueCell | 35135 | 1 | — | 0550-export.js |
| histSolFits | 35138 | 9 | — | 0550-export.js |
| histValueFits | 35150 | 21 | — | 0550-export.js |
| histToolFromFile | 35175 | 15 | — | 0550-export.js |
| histKeyExpr | 35191 | 1 | — | 0550-export.js |
| histFromComma | 35193 | 7 | — | 0550-export.js |
| histFromFile | 35204 | 6 | — | 0550-export.js |
| histExprFromFile | 35213 | 4 | — | 0550-export.js |
| histMinute | 35219 | 1 | — | 0550-export.js |
| histFileSame | 35232 | 23 | — | 0550-export.js |
| histAnswerKey | 35258 | 6 | — | 0550-export.js |
| histSameLine | 35267 | 2 | — | 0550-export.js |
| renumberRead | 35273 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35288 | 6 | — | 0550-export.js |
| parseHistoryFile | 35295 | 91 | — | 0550-export.js |
| histCsvKey | 35411 | 1 | — | 0550-export.js |
| readHistoryFile | 35420 | 85 | histPinned | 0550-export.js |
| historyFileText | 35509 | 1 | — | 0550-export.js |
| exportHistory | 35512 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35543 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35548 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35556 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35566 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35572 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35581 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35599 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35629 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35652 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35659 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35694 | 7 | — | 0570-back-pause.js |
| resetKeys | 35705 | 5 | — | 0570-back-pause.js |
| resetSheet | 35710 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35735 | 12 | — | 0570-back-pause.js |
| undoReady | 35749 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35753 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35755 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35758 | 7 | — | 0570-back-pause.js |
| resetAll | 35765 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35795 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35804 | 23 | — | 0570-back-pause.js |
| defsOf | 35827 | 1 | — | 0570-back-pause.js |
| namesGone | 35829 | 10 | — | 0570-back-pause.js |
| putBackLater | 35842 | 7 | — | 0570-back-pause.js |
| lostSheet | 35851 | 10 | — | 0570-back-pause.js |
| resetUndo | 35861 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35922 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35931 | 4 | — | 0570-back-pause.js |
| plainObj | 35935 | 1 | — | 0570-back-pause.js |
| keptInner | 35937 | 1 | — | 0570-back-pause.js |
| nameOk | 35939 | 1 | — | 0570-back-pause.js |
| textOk | 35940 | 1 | — | 0570-back-pause.js |
| defVarOk | 35941 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35942 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35945 | 2 | — | 0570-back-pause.js |
| backupValue | 35948 | 57 | — | 0570-back-pause.js |
| backupCheck | 36008 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36057 | 4 | — | 0570-back-pause.js |
| utf8Size | 36082 | 10 | — | 0570-back-pause.js |
| megabytes | 36092 | 1 | — | 0570-back-pause.js |
| groupedInt | 36093 | 1 | — | 0570-back-pause.js |
| backupOver | 36095 | 35 | — | 0570-back-pause.js |
| backupData | 36131 | 24 | — | 0570-back-pause.js |
| backupExport | 36155 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36192 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36206 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36224 | 13 | — | 0570-back-pause.js |
| backupArrived | 36238 | 7 | — | 0570-back-pause.js |
| backupSheet | 36246 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36276 | 1 | — | 0570-back-pause.js |
| defineEach | 36278 | 12 | — | 0570-back-pause.js |
| backupApply | 36290 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36341 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36342 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36375 | 3 | — | 0580-boot.js |
| activeSkin | 36378 | 1 | — | 0580-boot.js |
| skinFace | 36380 | 6 | — | 0580-boot.js |
| openSettingAt | 36387 | 8 | — | 0580-boot.js |
| openThemes | 36396 | 5 | — | 0580-boot.js |
| closeSkinTip | 36406 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36407 | 21 | skinTip | 0580-boot.js |
| tellBars | 36431 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36441 | 7 | — | 0580-boot.js |
| addKeyHint | 36449 | 4 | — | 0580-boot.js |
| syncKeyHints | 36453 | 6 | — | 0580-boot.js |
| fitKeyHints | 36461 | 13 | — | 0580-boot.js |
| applyTheme | 36475 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36506 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36530 | 20 | — | 0580-boot.js |
| chooseLanguage | 36553 | 5 | — | 0580-boot.js |
| langAutoLabel | 36559 | 5 | — | 0580-boot.js |
| langAutoNote | 36564 | 1 | — | 0580-boot.js |
| setLanguage | 36565 | 25 | — | 0580-boot.js |
| boot | 36614 | 28 | — | 0580-boot.js |
| startupMark | 36647 | 8 | — | 0580-boot.js |
| startEngine | 36655 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
