# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,262、ページの関数の一番上の関数 1,804、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24751 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32911 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31929 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26171 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5756 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33830 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24495 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27625 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29732 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14820 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36686 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18203 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26840 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23580 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9728 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20886 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34977 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22573 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21658 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18426 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12243 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23372 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31522 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28054 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18990 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34673 | 146 | tools | 0480-tools-1.js |
| revShells | 17682 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17946 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5059 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15524 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12413 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1891 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2886 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1713 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11470 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1898 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2391 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28235 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8843 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2853 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28348 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31801 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1895 | 57 | 2 | keepLine, releaseKept |
| histSel | 1873 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1900 | 8 | 2 | liveCell, liveCellOff |
| page | 2182 | 8 | 2 | setPage, settingsChanged |
| sugData | 13562 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1875 | 5 | 2 | memAdd, memOp |
| backupTip | 38883 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1873 | 4 | 2 | closeNews, showNews |
| fromBand | 1901 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5678 | 4 | 2 | commit, commitWork |
| stopping | 5678 | 4 | 2 | commit, commitWork |
| ansLater | 574 | 3 | 2 | ansAgain, ansBack |
| skinTip | 38948 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1873 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1900 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1971 | 2 | 2 | autoFold, foldKeys |
| refitT | 869 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 953 | 1 | 2 | openSettings, saveSettings |
| livePending | 1899 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3606 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5678 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12902 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13562 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37577 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38191 | 1 | 2 | fileSaved, saveText |
| S | 918 | 81 | 1 | openSettings |
| NF | 985 | 46 | 1 | applyNumFmt |
| commaMode | 985 | 30 | 1 | applyNumFmt |
| engineReady | 3606 | 11 | 1 | startEngine |
| ansNos | 1731 | 10 | 1 | setAnsNos |
| PRO | 1271 | 6 | 1 | proChanged |
| dualKeys | 2391 | 6 | 1 | applyDualKeys |
| keysFolded | 2435 | 6 | 1 | foldKeys |
| rpnKeys | 2346 | 5 | 1 | buildKeypad |
| histTouching | 1914 | 4 | 1 | histTouchEnd |
| digitsSeen | 29148 | 4 | 1 | digitsMark |
| histReveal | 1904 | 3 | 1 | revealHistLine |
| pinch | 2031 | 3 | 1 | bindPinch |
| engineName | 37091 | 3 | 1 | startEngine |
| ansFromPage | 584 | 2 | 1 | setAnsFromPage |
| liveRes | 1899 | 2 | 1 | showPreview |
| progEl | 2563 | 2 | 1 | progBand |
| rpnEl | 2763 | 2 | 1 | rpnPaint |
| previewTimer | 3606 | 2 | 1 | exprChanged |
| busyTimer | 5678 | 2 | 1 | commitWork |
| flashTimer | 6049 | 2 | 1 | flashRecorded |
| iRad | 15935 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| toolNorm | 446 | 1 | — | 0020-helpers.js |
| renderManual | 447 | 35 | — | 0020-helpers.js |
| manualGo | 482 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 540 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 590 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 847 | 1 | — | 0040-settings.js |
| clampText | 848 | 1 | — | 0040-settings.js |
| textFactor | 849 | 1 | — | 0040-settings.js |
| textScale | 850 | 1 | — | 0040-settings.js |
| histScale | 851 | 1 | — | 0040-settings.js |
| wrapMode | 859 | 1 | — | 0040-settings.js |
| wrapChars | 860 | 1 | — | 0040-settings.js |
| applyWrap | 861 | 5 | — | 0040-settings.js |
| applyTextSize | 870 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 886 | 5 | refitT | 0040-settings.js |
| setTextFactor | 893 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 967 | 4 | — | 0050-number-format.js |
| localeFormat | 974 | 11 | — | 0050-number-format.js |
| groupLike | 992 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1007 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1046 | 14 | — | 0050-number-format.js |
| isDigit | 1060 | 1 | — | 0050-number-format.js |
| ungroupDots | 1066 | 5 | — | 0050-number-format.js |
| unApart | 1074 | 1 | — | 0050-number-format.js |
| toInternal | 1075 | 12 | — | 0050-number-format.js |
| basedPoint | 1088 | 1 | — | 0050-number-format.js |
| toDisplay | 1093 | 1 | — | 0050-number-format.js |
| answerDisplay | 1095 | 1 | — | 0050-number-format.js |
| withSigns | 1096 | 7 | — | 0050-number-format.js |
| displayed | 1103 | 8 | — | 0050-number-format.js |
| mathSource | 1128 | 13 | — | 0050-number-format.js |
| commaMath | 1142 | 17 | — | 0050-number-format.js |
| decSign | 1160 | 1 | — | 0050-number-format.js |
| digitSpaces | 1172 | 27 | — | 0050-number-format.js |
| groupedRun | 1202 | 11 | — | 0050-number-format.js |
| barsProblem | 1216 | 5 | — | 0050-number-format.js |
| formatProblem | 1222 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1272 | 8 | — | 0060-pro.js |
| proOffered | 1280 | 1 | — | 0060-pro.js |
| hasPro | 1281 | 1 | — | 0060-pro.js |
| proGate | 1352 | 6 | — | 0060-pro.js |
| maxPrecision | 1358 | 1 | — | 0060-pro.js |
| try3dLeft | 1368 | 4 | — | 0060-pro.js |
| can3d | 1372 | 1 | — | 0060-pro.js |
| may3d | 1374 | 1 | — | 0060-pro.js |
| open3dOk | 1376 | 6 | — | 0060-pro.js |
| startTry3d | 1382 | 6 | — | 0060-pro.js |
| endTry3d | 1389 | 7 | — | 0060-pro.js |
| showTry3d | 1396 | 1 | — | 0060-pro.js |
| trycadLeft | 1401 | 1 | — | 0060-pro.js |
| trycadMark | 1405 | 1 | — | 0060-pro.js |
| trycadWasOn | 1406 | 1 | — | 0060-pro.js |
| cadOk | 1407 | 12 | — | 0060-pro.js |
| endTrycad | 1419 | 6 | — | 0060-pro.js |
| left3d | 1427 | 6 | — | 0060-pro.js |
| reviewApi | 1457 | 4 | — | 0060-pro.js |
| reviewRec | 1461 | 1 | — | 0060-pro.js |
| installTime | 1469 | 6 | — | 0060-pro.js |
| reviewWhy | 1476 | 22 | — | 0060-pro.js |
| reviewMoment | 1499 | 6 | — | 0060-pro.js |
| askReview | 1505 | 6 | — | 0060-pro.js |
| reviewNote | 1511 | 1 | — | 0060-pro.js |
| noteUse | 1517 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1522 | 9 | — | 0060-pro.js |
| reviewDone | 1532 | 7 | — | 0060-pro.js |
| decimalsOnly | 1546 | 1 | — | 0060-pro.js |
| withFraction | 1548 | 1 | — | 0060-pro.js |
| optsFor | 1549 | 4 | — | 0060-pro.js |
| addNotes | 1556 | 4 | — | 0060-pro.js |
| exactBeside | 1563 | 4 | — | 0060-pro.js |
| plainerForms | 1567 | 19 | — | 0060-pro.js |
| engineOpts | 1586 | 7 | — | 0060-pro.js |
| timeLimit | 1618 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1636 | 14 | — | 0070-history.js |
| histLineCheck | 1678 | 16 | — | 0070-history.js |
| validAnsNo | 1694 | 1 | — | 0070-history.js |
| histNoOf | 1712 | 1 | — | 0070-history.js |
| numberLines | 1715 | 6 | histNo | 0070-history.js |
| ansSkip | 1730 | 1 | — | 0070-history.js |
| setAnsNos | 1739 | 4 | ansNos | 0070-history.js |
| ansOf | 1745 | 13 | — | 0070-history.js |
| ansFollowHistory | 1760 | 9 | — | 0070-history.js |
| ansOfNow | 1770 | 7 | — | 0070-history.js |
| keepAsAns | 1779 | 15 | — | 0070-history.js |
| ansAgain | 1794 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1817 | 6 | — | 0070-history.js |
| ansNowAt | 1824 | 6 | — | 0070-history.js |
| toAsk | 1845 | 1 | — | 0070-history.js |
| askUses | 1846 | 16 | — | 0070-history.js |
| saveHistoryNow | 1863 | 1 | — | 0070-history.js |
| trimHistory | 1866 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1925 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1931 | 1 | — | 0080-elements-1.js |
| histUser | 1932 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1933 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1959 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1974 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1985 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2007 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2013 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2032 | 1 | — | 0080-elements-1.js |
| pinchApply | 2035 | 9 | — | 0080-elements-1.js |
| freezeLong | 2048 | 9 | — | 0080-elements-1.js |
| thawLong | 2057 | 1 | — | 0080-elements-1.js |
| bindPinch | 2058 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2168 | 1 | — | 0080-elements-1.js |
| makeKey | 2207 | 46 | — | 0080-elements-1.js |
| bindPress | 2256 | 25 | — | 0080-elements-1.js |
| openVarPop | 2284 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2296 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2302 | 1 | — | 0080-elements-1.js |
| symPage | 2306 | 23 | — | 0080-elements-1.js |
| symFields | 2330 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2347 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2393 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2416 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2417 | 12 | — | 0080-elements-1.js |
| foldKeys | 2436 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2452 | 35 | — | 0080-elements-1.js |
| setPage | 2487 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2500 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2513 | 9 | — | 0080-elements-1.js |
| progOn | 2533 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2534 | 4 | — | 0080-elements-1.js |
| progType | 2539 | 7 | — | 0080-elements-1.js |
| progInt | 2547 | 5 | — | 0080-elements-1.js |
| progParts | 2552 | 11 | — | 0080-elements-1.js |
| progBand | 2564 | 10 | progEl | 0080-elements-1.js |
| progSave | 2574 | 1 | — | 0080-elements-1.js |
| rpnClean | 2590 | 10 | — | 0080-elements-1.js |
| rpnItem | 2601 | 8 | — | 0080-elements-1.js |
| rpnLine | 2610 | 1 | — | 0080-elements-1.js |
| rpnFill | 2612 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2619 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2626 | 1 | — | 0080-elements-1.js |
| rpnSave | 2628 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2629 | 1 | — | 0080-elements-1.js |
| rpnKey | 2633 | 7 | — | 0080-elements-1.js |
| rpnArg | 2643 | 14 | — | 0080-elements-1.js |
| rpnWork | 2660 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2670 | 1 | — | 0080-elements-1.js |
| rpnTake | 2671 | 16 | — | 0080-elements-1.js |
| rpnOp | 2687 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2712 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2723 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2734 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2740 | 7 | — | 0080-elements-1.js |
| rpnShown | 2751 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2764 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2793 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2796 | 6 | — | 0080-elements-1.js |
| progRefresh | 2803 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2808 | 37 | — | 0080-elements-1.js |
| offerUndo | 2854 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2859 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2877 | 6 | — | 0080-elements-1.js |
| nfOpts | 2887 | 1 | — | 0080-elements-1.js |
| tgt | 2891 | 1 | — | 0080-elements-1.js |
| boxed | 2891 | 1 | — | 0080-elements-1.js |
| targetChanged | 2894 | 1 | — | 0080-elements-1.js |
| boxSelected | 2896 | 1 | — | 0080-elements-1.js |
| stepOver | 2898 | 1 | — | 0080-elements-1.js |
| insert | 2899 | 34 | — | 0080-elements-1.js |
| naturalKey | 2938 | 17 | — | 0080-elements-1.js |
| naturalMove | 2957 | 11 | — | 0080-elements-1.js |
| mlOn | 2976 | 1 | — | 0080-elements-1.js |
| mlSetup | 2987 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3018 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3020 | 1 | — | 0080-elements-1.js |
| mlFromField | 3024 | 22 | — | 0080-elements-1.js |
| mlPlain | 3046 | 5 | — | 0080-elements-1.js |
| mlChanged | 3053 | 9 | — | 0080-elements-1.js |
| mlText | 3062 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3063 | 2 | — | 0080-elements-1.js |
| mlWords | 3066 | 5 | — | 0080-elements-1.js |
| mlInsert | 3072 | 14 | — | 0080-elements-1.js |
| mlAction | 3087 | 8 | — | 0080-elements-1.js |
| action | 3095 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3185 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3304 | 14 | — | 0080-elements-1.js |
| autosize | 3318 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3340 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3347 | 15 | — | 0080-elements-1.js |
| revealX | 3362 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3385 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3420 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3421 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3457 | 1 | — | 0086-key-modes.js |
| kmParen | 3459 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3465 | 5 | — | 0086-key-modes.js |
| kmBuild | 3470 | 12 | — | 0086-key-modes.js |
| firstModes | 3483 | 5 | — | 0086-key-modes.js |
| kmTitle | 3488 | 1 | — | 0086-key-modes.js |
| kmChoose | 3489 | 5 | — | 0086-key-modes.js |
| kmSet | 3494 | 4 | — | 0086-key-modes.js |
| kmSync | 3499 | 23 | — | 0086-key-modes.js |
| kmLeave | 3523 | 1 | — | 0086-key-modes.js |
| focusExpr | 3524 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3538 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3557 | 9 | — | 0090-elements-2.js |
| givenExpr | 3573 | 23 | — | 0090-elements-2.js |
| normalizeField | 3596 | 7 | — | 0090-elements-2.js |
| noteField | 3613 | 9 | — | 0090-elements-2.js |
| stepField | 3622 | 13 | — | 0090-elements-2.js |
| syncTyping | 3637 | 1 | — | 0090-elements-2.js |
| exprChanged | 3638 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3659 | 1 | — | 0090-elements-2.js |
| asRead | 3660 | 1 | — | 0090-elements-2.js |
| treeProblem | 3662 | 23 | — | 0090-elements-2.js |
| isOpen | 3686 | 1 | — | 0090-elements-2.js |
| updateMathView | 3690 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3723 | 9 | — | 0090-elements-2.js |
| mathMarks | 3735 | 9 | — | 0090-elements-2.js |
| naturalSource | 3750 | 8 | — | 0090-elements-2.js |
| revealAt | 3758 | 10 | — | 0090-elements-2.js |
| revealIn | 3769 | 5 | — | 0090-elements-2.js |
| inputNotes | 3820 | 72 | — | 0090-elements-2.js |
| withNotes | 3894 | 10 | — | 0090-elements-2.js |
| previewFor | 3906 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3931 | 9 | — | 0090-elements-2.js |
| previewRefs | 3943 | 9 | — | 0090-elements-2.js |
| stopPreview | 3954 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3955 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3994 | 17 | — | 0090-elements-2.js |
| resultOf | 4013 | 1 | — | 0090-elements-2.js |
| shownText | 4014 | 6 | — | 0090-elements-2.js |
| displayResult | 4020 | 7 | — | 0090-elements-2.js |
| typedAgain | 4031 | 5 | — | 0090-elements-2.js |
| copyResultText | 4036 | 5 | — | 0090-elements-2.js |
| latexOf | 4044 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4078 | 20 | — | 0090-elements-2.js |
| ungroupText | 4100 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4106 | 4 | — | 0090-elements-2.js |
| resultText | 4110 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4121 | 40 | — | 0090-elements-2.js |
| supText | 4174 | 1 | — | 0090-elements-2.js |
| topApprox | 4176 | 13 | — | 0090-elements-2.js |
| answerWords | 4192 | 6 | — | 0090-elements-2.js |
| resultLines | 4199 | 7 | — | 0090-elements-2.js |
| hasUnits | 4207 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4213 | 7 | — | 0090-elements-2.js |
| numberNodes | 4223 | 41 | — | 0090-elements-2.js |
| plainInto | 4265 | 14 | — | 0090-elements-2.js |
| groupText | 4285 | 14 | — | 0090-elements-2.js |
| mathWords | 4303 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4367 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4398 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4435 | 7 | — | 0090-elements-2.js |
| showResult | 4442 | 20 | — | 0090-elements-2.js |
| showReply | 4462 | 1 | — | 0090-elements-2.js |
| fitLines | 4465 | 34 | — | 0090-elements-2.js |
| isMathWord | 4502 | 1 | — | 0090-elements-2.js |
| mathResult | 4505 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4716 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4717 | 6 | — | 0090-elements-2.js |
| argName | 4803 | 8 | — | 0090-elements-2.js |
| argNames | 4811 | 1 | — | 0090-elements-2.js |
| kindText | 4812 | 7 | — | 0090-elements-2.js |
| localMessage | 4821 | 16 | — | 0090-elements-2.js |
| sayable | 4845 | 1 | — | 0090-elements-2.js |
| POLE | 4846 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4847 | 1 | — | 0090-elements-2.js |
| typedCall | 4849 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4853 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4864 | 1 | — | 0100-giac-1.js |
| casKind | 4868 | 4 | — | 0100-giac-1.js |
| lateReply | 4872 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4874 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4887 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4888 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4898 | 7 | — | 0100-giac-1.js |
| casHint | 4906 | 13 | — | 0100-giac-1.js |
| casLoad | 4922 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4926 | 9 | — | 0100-giac-1.js |
| casFailText | 4937 | 1 | — | 0100-giac-1.js |
| casPlain | 4944 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4945 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4950 | 6 | — | 0100-giac-1.js |
| casChecks | 4959 | 1 | — | 0100-giac-1.js |
| casSame | 4960 | 1 | — | 0100-giac-1.js |
| casClose | 4960 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4961 | 1 | — | 0100-giac-1.js |
| casCheck | 4961 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4968 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4998 | 21 | — | 0100-giac-1.js |
| casAngled | 5024 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5030 | 16 | — | 0100-giac-1.js |
| casSigned | 5049 | 9 | — | 0100-giac-1.js |
| casTry | 5059 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5207 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5230 | 64 | — | 0100-giac-1.js |
| whyNone | 5295 | 6 | — | 0100-giac-1.js |
| topArgs | 5302 | 10 | — | 0100-giac-1.js |
| orderNote | 5314 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5317 | 1 | — | 0100-giac-1.js |
| engineForm | 5318 | 1 | — | 0100-giac-1.js |
| exactAgain | 5329 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5340 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5378 | 15 | — | 0100-giac-1.js |
| quantityName | 5393 | 1 | — | 0100-giac-1.js |
| dimText | 5395 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5407 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5417 | 11 | — | 0100-giac-1.js |
| targetOf | 5429 | 19 | — | 0100-giac-1.js |
| dimSum | 5449 | 1 | — | 0100-giac-1.js |
| powersOf | 5450 | 1 | — | 0100-giac-1.js |
| sourceOf | 5452 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5471 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5472 | 1 | — | 0100-giac-1.js |
| otherKind | 5473 | 1 | — | 0100-giac-1.js |
| nearKind | 5476 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5528 | 25 | — | 0100-giac-1.js |
| showPreview | 5561 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5573 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5574 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5575 | 39 | — | 0100-giac-1.js |
| inchHint | 5617 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5631 | 1 | — | 0100-giac-1.js |
| symbolNote | 5634 | 21 | — | 0100-giac-1.js |
| inNote | 5656 | 4 | — | 0100-giac-1.js |
| inchNote | 5660 | 10 | — | 0100-giac-1.js |
| cutMessage | 5671 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5693 | 1 | — | 0100-giac-1.js |
| fieldStep | 5694 | 1 | — | 0100-giac-1.js |
| later | 5695 | 1 | — | 0100-giac-1.js |
| waits | 5696 | 1 | — | 0100-giac-1.js |
| commit | 5717 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5736 | 5 | — | 0100-giac-1.js |
| unanswered | 5743 | 7 | — | 0100-giac-1.js |
| exactCame | 5753 | 3 | — | 0100-giac-1.js |
| commitWork | 5756 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6041 | 1 | — | 0100-giac-1.js |
| keptStale | 6042 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6046 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6050 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6060 | 12 | — | 0100-giac-1.js |
| keepLine | 6072 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6113 | 20 | — | 0100-giac-1.js |
| releaseKept | 6135 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6167 | 1 | — | 0100-giac-1.js |
| keptCut | 6174 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6225 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6250 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6283 | 16 | — | 0100-giac-1.js |
| definitionKept | 6301 | 23 | — | 0100-giac-1.js |
| definitionMade | 6324 | 11 | — | 0100-giac-1.js |
| setInput | 6335 | 12 | — | 0100-giac-1.js |
| hasAns | 6353 | 1 | — | 0110-giac-2.js |
| ansResolved | 6354 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6375 | 7 | — | 0110-giac-2.js |
| announce | 6407 | 7 | — | 0110-giac-2.js |
| formBoxes | 6440 | 1 | — | 0110-giac-2.js |
| cfRow | 6442 | 1 | — | 0110-giac-2.js |
| cfCol | 6443 | 1 | — | 0110-giac-2.js |
| cfOp | 6444 | 1 | — | 0110-giac-2.js |
| cfBig | 6445 | 1 | — | 0110-giac-2.js |
| cfT | 6446 | 1 | — | 0110-giac-2.js |
| cfLbl | 6447 | 1 | — | 0110-giac-2.js |
| textWidth | 6547 | 1 | — | 0110-giac-2.js |
| cfTeX | 6549 | 1 | — | 0110-giac-2.js |
| renderTeX | 6550 | 4 | — | 0110-giac-2.js |
| scanBox | 6558 | 11 | — | 0110-giac-2.js |
| boxText | 6570 | 5 | — | 0110-giac-2.js |
| asUnknown | 6578 | 5 | — | 0110-giac-2.js |
| formUnknown | 6586 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6588 | 9 | — | 0110-giac-2.js |
| formVar | 6598 | 5 | — | 0110-giac-2.js |
| formValue | 6603 | 10 | — | 0110-giac-2.js |
| eqNames | 6614 | 4 | — | 0110-giac-2.js |
| countEq | 6618 | 1 | — | 0110-giac-2.js |
| formProblems | 6620 | 36 | — | 0110-giac-2.js |
| formMissing | 6657 | 9 | — | 0110-giac-2.js |
| openForm | 6667 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6790 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6852 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6876 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6926 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6930 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6965 | 7 | — | 0110-giac-2.js |
| showCellPos | 6972 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6977 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7006 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7016 | 1 | — | 0110-giac-2.js |
| buildEquations | 7017 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7051 | 2 | — | 0110-giac-2.js |
| removeEquation | 7053 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7064 | 6 | — | 0110-giac-2.js |
| eqSide | 7071 | 5 | — | 0110-giac-2.js |
| solveExpr | 7076 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7090 | 4 | — | 0110-giac-2.js |
| closeForm | 7094 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7106 | 4 | — | 0110-giac-2.js |
| focusBox | 7113 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7122 | 11 | — | 0110-giac-2.js |
| formEnter | 7136 | 17 | — | 0110-giac-2.js |
| formChanged | 7153 | 68 | — | 0110-giac-2.js |
| revealResult | 7225 | 14 | — | 0110-giac-2.js |
| formInsert | 7240 | 17 | — | 0110-giac-2.js |
| formCalculate | 7257 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7290 | 8 | — | 0110-giac-2.js |
| formRestore | 7298 | 8 | — | 0110-giac-2.js |
| formRemember | 7307 | 19 | — | 0110-giac-2.js |
| keepDraft | 7329 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7334 | 5 | — | 0110-giac-2.js |
| formStep | 7340 | 14 | — | 0110-giac-2.js |
| formClear | 7354 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7365 | 23 | — | 0110-giac-2.js |
| matrixCells | 7389 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7399 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7412 | 8 | — | 0110-giac-2.js |
| tableIn | 7429 | 18 | — | 0110-giac-2.js |
| splitRow | 7447 | 1 | — | 0110-giac-2.js |
| pasteValue | 7463 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7471 | 10 | — | 0110-giac-2.js |
| pastedValues | 7482 | 7 | — | 0110-giac-2.js |
| pastedCells | 7490 | 8 | — | 0110-giac-2.js |
| pasteText | 7500 | 6 | — | 0110-giac-2.js |
| clipApi | 7509 | 1 | — | 0110-giac-2.js |
| clipShow | 7512 | 4 | — | 0110-giac-2.js |
| clipLook | 7516 | 8 | — | 0110-giac-2.js |
| clipPaste | 7524 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7537 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7606 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7615 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7644 | 27 | — | 0110-giac-2.js |
| parseBlock | 7672 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7686 | 21 | — | 0110-giac-2.js |
| formPaste | 7707 | 28 | — | 0110-giac-2.js |
| splitTop | 7737 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7748 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7791 | 9 | — | 0110-giac-2.js |
| hasX | 7806 | 1 | — | 0110-giac-2.js |
| r6 | 7807 | 1 | — | 0110-giac-2.js |
| eqVars | 7808 | 4 | — | 0110-giac-2.js |
| formGraphable | 7812 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7832 | 12 | — | 0110-giac-2.js |
| around | 7844 | 1 | — | 0110-giac-2.js |
| pairText | 7846 | 1 | — | 0110-giac-2.js |
| formGraph | 7847 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7931 | 11 | — | 0120-giac-3.js |
| plotSystem | 7943 | 15 | — | 0120-giac-3.js |
| matrixRows | 7969 | 15 | — | 0120-giac-3.js |
| graphRoute | 7984 | 39 | — | 0120-giac-3.js |
| graphOf | 8023 | 23 | — | 0120-giac-3.js |
| graphLabel | 8047 | 2 | — | 0120-giac-3.js |
| plottable | 8054 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8063 | 1 | — | 0120-giac-3.js |
| beforeClose | 8065 | 4 | — | 0120-giac-3.js |
| selectBox | 8071 | 17 | — | 0120-giac-3.js |
| firstPart | 8090 | 1 | — | 0120-giac-3.js |
| referenceParts | 8104 | 1 | — | 0120-giac-3.js |
| referenceText | 8105 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8106 | 1 | — | 0120-giac-3.js |
| lineRefs | 8108 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8109 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8136 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8158 | 1 | — | 0120-giac-3.js |
| asValue | 8161 | 1 | — | 0120-giac-3.js |
| refsPut | 8163 | 23 | — | 0120-giac-3.js |
| putAns | 8192 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8203 | 1 | — | 0120-giac-3.js |
| isOwnName | 8214 | 1 | — | 0120-giac-3.js |
| ansApart | 8215 | 1 | — | 0120-giac-3.js |
| ansFixed | 8216 | 12 | — | 0120-giac-3.js |
| ansNot | 8228 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8242 | 1 | — | 0120-giac-3.js |
| hasConstant | 8275 | 4 | — | 0120-giac-3.js |
| rowValue | 8280 | 9 | — | 0120-giac-3.js |
| insertText | 8293 | 1 | — | 0120-giac-3.js |
| wrapValue | 8294 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8297 | 7 | — | 0120-giac-3.js |
| roundHowText | 8305 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8311 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8317 | 1 | — | 0120-giac-3.js |
| sureZeros | 8322 | 5 | — | 0120-giac-3.js |
| farFrom | 8328 | 8 | — | 0120-giac-3.js |
| halfUlp | 8337 | 1 | — | 0120-giac-3.js |
| keptValue | 8345 | 10 | — | 0120-giac-3.js |
| applyUnc | 8357 | 1 | — | 0120-giac-3.js |
| settlePM | 8362 | 1 | — | 0120-giac-3.js |
| settleUnc | 8367 | 23 | — | 0120-giac-3.js |
| pmRight | 8407 | 1 | — | 0120-giac-3.js |
| lossKind | 8408 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8423 | 1 | — | 0120-giac-3.js |
| lossFound | 8427 | 18 | — | 0120-giac-3.js |
| settleLoss | 8447 | 35 | — | 0120-giac-3.js |
| lossPreview | 8484 | 6 | — | 0120-giac-3.js |
| decParts | 8492 | 1 | — | 0120-giac-3.js |
| sigDigits | 8494 | 1 | — | 0120-giac-3.js |
| roundSig | 8496 | 1 | — | 0120-giac-3.js |
| decAgree | 8498 | 1 | — | 0120-giac-3.js |
| curPrecision | 8500 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8504 | 1 | — | 0120-giac-3.js |
| ansBack | 8520 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8538 | 1 | — | 0120-giac-3.js |
| bigGet | 8544 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8547 | 1 | — | 0120-giac-3.js |
| bigTried | 8548 | 1 | — | 0120-giac-3.js |
| hpGet | 8549 | 1 | — | 0120-giac-3.js |
| selUnc | 8553 | 5 | — | 0120-giac-3.js |
| lineUsable | 8559 | 1 | — | 0120-giac-3.js |
| refApprox | 8561 | 7 | — | 0120-giac-3.js |
| refineRefs | 8572 | 36 | — | 0120-giac-3.js |
| askExact | 8618 | 8 | — | 0120-giac-3.js |
| askValue | 8626 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8642 | 23 | — | 0120-giac-3.js |
| knowSure | 8667 | 26 | — | 0120-giac-3.js |
| sureRefs | 8694 | 6 | — | 0120-giac-3.js |
| lineAgain | 8705 | 1 | — | 0120-giac-3.js |
| ungrouped | 8706 | 1 | — | 0120-giac-3.js |
| bigExact | 8707 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8748 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8760 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8766 | 4 | — | 0120-giac-3.js |
| insertResult | 8771 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8810 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8819 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8821 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8827 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8828 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8836 | 1 | — | 0120-giac-3.js |
| renderHistory | 8844 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8883 | 4 | — | 0120-giac-3.js |
| drawOlder | 8887 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8902 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8906 | 12 | — | 0120-giac-3.js |
| historyItem | 8919 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8982 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9008 | 16 | — | 0120-giac-3.js |
| oneItems | 9031 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9032 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9033 | 11 | — | 0120-giac-3.js |
| oneLines | 9044 | 14 | — | 0120-giac-3.js |
| edgeFade | 9060 | 6 | — | 0120-giac-3.js |
| fadeSel | 9070 | 1 | — | 0120-giac-3.js |
| fadesIn | 9071 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9084 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9096 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9127 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9179 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9180 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9188 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9223 | 1 | — | 0120-giac-3.js |
| historyMenu | 9224 | 93 | — | 0120-giac-3.js |
| functionOfX | 9320 | 8 | — | 0120-giac-3.js |
| outerParens | 9329 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9348 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9407 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9417 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9427 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9440 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9445 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9457 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9459 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9472 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9475 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9495 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9501 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9502 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9509 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9539 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9540 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9544 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9562 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9680 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9728 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9919 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9981 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10016 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10037 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11151 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11165 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11168 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11174 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11175 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11192 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11196 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11197 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11209 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11219 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11281 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11321 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11454 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11496 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11503 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11504 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11516 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11517 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11518 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11519 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11525 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11551 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11565 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11572 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11588 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11657 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11699 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11708 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11717 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11726 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11736 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11752 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11760 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11766 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11782 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11787 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11799 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11800 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11802 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11805 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11811 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11824 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11825 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11827 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11834 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11852 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11863 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11868 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11889 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11899 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11909 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11916 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11924 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11925 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11974 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11978 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11988 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12037 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12055 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12056 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12057 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12058 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12061 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12066 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12073 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12076 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12089 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12091 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12102 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12110 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12138 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12140 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12154 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12170 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12204 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12218 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12225 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12226 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12238 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12243 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12405 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12415 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12433 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12442 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12463 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12469 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12490 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12496 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12506 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12521 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12553 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12558 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12597 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12627 | 4 | — | 0150-a-line-of-the.js |
| layers | 12631 | 17 | — | 0150-a-line-of-the.js |
| panel | 12650 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12695 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12770 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12778 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12795 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12846 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12876 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12903 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12908 | 14 | — | 0160-examples.js |
| runStarter | 12922 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12932 | 1 | — | 0160-examples.js |
| useExample | 13074 | 4 | — | 0160-examples.js |
| openExamples | 13078 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13114 | 8 | — | 0170-catalogs.js |
| readCatalog | 13129 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13184 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13192 | 7 | — | 0170-catalogs.js |
| catName | 13240 | 1 | — | 0170-catalogs.js |
| openCatalog | 13402 | 67 | — | 0170-catalogs.js |
| localName | 13474 | 8 | — | 0170-catalogs.js |
| catalogRow | 13482 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13522 | 6 | — | 0170-catalogs.js |
| argSep | 13530 | 1 | — | 0170-catalogs.js |
| syntaxText | 13531 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13542 | 4 | — | 0170-catalogs.js |
| useItem | 13546 | 5 | — | 0170-catalogs.js |
| unitText | 13589 | 5 | — | 0170-catalogs.js |
| loadSugData | 13594 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13601 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13629 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13645 | 15 | — | 0170-catalogs.js |
| unitsIn | 13662 | 14 | — | 0170-catalogs.js |
| unitNote | 13676 | 1 | — | 0170-catalogs.js |
| conversionChips | 13714 | 13 | — | 0170-catalogs.js |
| nameChips | 13729 | 40 | — | 0170-catalogs.js |
| unitCategory | 13770 | 4 | — | 0170-catalogs.js |
| showSuggest | 13774 | 11 | — | 0170-catalogs.js |
| applySuggest | 13786 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13813 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13855 | 62 | — | 0170-catalogs.js |
| argContext | 13923 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13941 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13978 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14010 | 1 | — | 0180-plot.js |
| topParts | 14012 | 12 | — | 0180-plot.js |
| topEquals | 14025 | 9 | — | 0180-plot.js |
| polarText | 14035 | 1 | — | 0180-plot.js |
| lineItems | 14037 | 28 | — | 0180-plot.js |
| equal2dKey | 14069 | 1 | — | 0180-plot.js |
| equal2dFor | 14070 | 9 | — | 0180-plot.js |
| plotItems | 14079 | 7 | — | 0180-plot.js |
| itemDefines | 14089 | 1 | — | 0180-plot.js |
| boxKind | 14104 | 1 | — | 0180-plot.js |
| tRange | 14106 | 1 | — | 0180-plot.js |
| sampleCurve | 14108 | 28 | — | 0180-plot.js |
| marchCells | 14138 | 48 | — | 0180-plot.js |
| gridAxis | 14186 | 1 | — | 0180-plot.js |
| computeImplicit | 14188 | 50 | — | 0180-plot.js |
| implicitWindow | 14239 | 8 | — | 0180-plot.js |
| shownExpr | 14250 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14262 | 1 | — | 0190-sliders.js |
| fkLetters | 14265 | 4 | — | 0190-sliders.js |
| sliderLetters | 14269 | 10 | — | 0190-sliders.js |
| withSliders | 14280 | 4 | — | 0190-sliders.js |
| sliderOf | 14287 | 9 | — | 0190-sliders.js |
| sliderSet | 14296 | 5 | — | 0190-sliders.js |
| sliderValues | 14301 | 5 | — | 0190-sliders.js |
| sliderShown | 14306 | 1 | — | 0190-sliders.js |
| sliderBox | 14309 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14437 | 22 | — | 0190-sliders.js |
| sliderGif | 14461 | 39 | — | 0190-sliders.js |
| frameWithBand | 14501 | 12 | — | 0190-sliders.js |
| closedCurve | 14515 | 6 | — | 0190-sliders.js |
| selfCrossings | 14527 | 35 | — | 0190-sliders.js |
| crossesItself | 14562 | 40 | — | 0190-sliders.js |
| polarCover | 14611 | 42 | — | 0190-sliders.js |
| overlapShare | 14653 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14693 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14724 | 1 | — | 0190-sliders.js |
| curveValue | 14725 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14746 | 23 | — | 0190-sliders.js |
| computeCurves | 14769 | 12 | — | 0190-sliders.js |
| curvesBox | 14782 | 8 | — | 0190-sliders.js |
| drawCurves | 14790 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14810 | 10 | — | 0190-sliders.js |
| openPlot | 14820 | 213 | — | 0190-sliders.js |
| openPlotWith | 15041 | 30 | — | 0190-sliders.js |
| askEngine | 15076 | 4 | — | 0190-sliders.js |
| askNumber | 15085 | 4 | — | 0190-sliders.js |
| askText | 15091 | 1 | — | 0190-sliders.js |
| withoutC | 15095 | 8 | — | 0190-sliders.js |
| applyPending | 15104 | 45 | — | 0190-sliders.js |
| compute | 15149 | 98 | — | 0190-sliders.js |
| autoView | 15247 | 50 | — | 0190-sliders.js |
| ctlRoom | 15298 | 4 | — | 0190-sliders.js |
| withoutRoom | 15303 | 5 | — | 0190-sliders.js |
| gifRoom | 15309 | 5 | — | 0190-sliders.js |
| niceStep | 15314 | 6 | — | 0190-sliders.js |
| fmt | 15321 | 7 | — | 0190-sliders.js |
| gridValues | 15330 | 8 | — | 0190-sliders.js |
| viewOk | 15339 | 4 | — | 0190-sliders.js |
| draw | 15343 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15454 | 27 | — | 0190-sliders.js |
| shortValue | 15483 | 10 | — | 0190-sliders.js |
| zoom | 15493 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15524 | 134 | — | 0190-sliders.js |
| showPoint | 15658 | 22 | — | 0190-sliders.js |
| setItems | 15681 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15713 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15761 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15762 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15767 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15783 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15787 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15788 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15803 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15832 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15846 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15871 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15933 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15938 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15939 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15941 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15945 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15957 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15971 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15977 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15986 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16012 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16030 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16054 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16066 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16075 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16078 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16080 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16088 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16108 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16131 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16139 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16141 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16155 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16181 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16183 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16189 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16204 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16212 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16214 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16234 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16257 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16263 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16270 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16292 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16323 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16329 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16339 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16371 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16391 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16393 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16403 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16421 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16429 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16436 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16453 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16465 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16478 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16480 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16485 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16491 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16492 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16494 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16495 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16502 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16512 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16520 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16572 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16593 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16598 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16606 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16621 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16653 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16722 | 65 | — | 0230-area.js |
| syncAreaBox | 16788 | 8 | — | 0230-area.js |
| setAreaOpen | 16798 | 11 | — | 0230-area.js |
| revToggled | 16811 | 11 | — | 0230-area.js |
| revFailed | 16830 | 6 | — | 0230-area.js |
| revLit | 16836 | 1 | — | 0230-area.js |
| revTo3d | 16837 | 25 | — | 0230-area.js |
| revHint | 16864 | 13 | — | 0230-area.js |
| revReady | 16879 | 7 | — | 0230-area.js |
| buildShapes | 16890 | 27 | — | 0230-area.js |
| buildShapes2d | 16917 | 1 | — | 0230-area.js |
| drawShape2d | 16920 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16932 | 23 | — | 0230-area.js |
| areaG | 16955 | 1 | — | 0230-area.js |
| areaTyped | 16959 | 1 | — | 0230-area.js |
| areaPairChanged | 16960 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17032 | 16 | — | 0230-area.js |
| findCrossings | 17052 | 44 | — | 0230-area.js |
| crossingsOver | 17099 | 12 | — | 0230-area.js |
| short | 17112 | 1 | — | 0230-area.js |
| splitRoots | 17114 | 8 | — | 0230-area.js |
| computeArea | 17125 | 12 | — | 0230-area.js |
| areaNotDrawn | 17138 | 10 | — | 0230-area.js |
| areaKey | 17149 | 4 | — | 0230-area.js |
| showAreaMode | 17153 | 7 | — | 0230-area.js |
| setAreaMode | 17160 | 11 | — | 0230-area.js |
| revealArea | 17172 | 9 | — | 0230-area.js |
| computeAreaOnly | 17182 | 95 | — | 0230-area.js |
| seriesY | 17279 | 11 | — | 0230-area.js |
| drawArea | 17290 | 88 | — | 0230-area.js |
| fmtK | 17379 | 5 | — | 0230-area.js |
| revState | 17385 | 4 | — | 0230-area.js |
| revUndoable | 17389 | 12 | — | 0230-area.js |
| revRestore | 17401 | 7 | — | 0230-area.js |
| revOpen | 17409 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17428 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17429 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17431 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17436 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17448 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17451 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17464 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17479 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17528 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17535 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17542 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17553 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17576 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17597 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17611 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17621 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17625 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17680 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17682 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17828 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17855 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17946 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18092 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18124 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18137 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18153 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18154 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18156 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18168 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18181 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18188 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18192 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18203 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18409 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18426 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18592 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18610 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18613 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18637 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18657 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18664 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18689 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18702 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18768 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18881 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18916 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18929 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18959 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18981 | 1 | — | 0260-volume.js |
| shapeTo3d | 18983 | 7 | — | 0260-volume.js |
| buildVolume3d | 18990 | 146 | — | 0260-volume.js |
| volumeAuto | 19138 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19150 | 7 | — | 0260-volume.js |
| drawSphere | 19159 | 26 | — | 0260-volume.js |
| clearVolume | 19186 | 8 | — | 0260-volume.js |
| setVolumeShade | 19196 | 15 | — | 0260-volume.js |
| solidNow | 19219 | 7 | — | 0260-volume.js |
| showSolidValues | 19226 | 17 | — | 0260-volume.js |
| solidRefresh | 19244 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19249 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19256 | 30 | — | 0260-volume.js |
| volumeSetup | 19287 | 10 | — | 0260-volume.js |
| realRegion | 19307 | 10 | — | 0260-volume.js |
| findRealRegion | 19317 | 58 | — | 0260-volume.js |
| signChanges | 19376 | 9 | — | 0260-volume.js |
| polar | 19385 | 1 | — | 0260-volume.js |
| regionExpr | 19388 | 6 | — | 0260-volume.js |
| regionNumeric | 19396 | 10 | — | 0260-volume.js |
| regionDigits | 19407 | 1 | — | 0260-volume.js |
| regionExact | 19413 | 1 | — | 0260-volume.js |
| regionIntegral | 19416 | 8 | — | 0260-volume.js |
| aboutValue | 19425 | 1 | — | 0260-volume.js |
| computeVolume | 19428 | 32 | — | 0260-volume.js |
| encOffer | 19463 | 9 | — | 0260-volume.js |
| computeSurface | 19474 | 71 | — | 0260-volume.js |
| encD | 19568 | 1 | — | 0260-volume.js |
| encGrid | 19570 | 5 | — | 0260-volume.js |
| encParts | 19576 | 22 | — | 0260-volume.js |
| encEdge | 19600 | 14 | — | 0260-volume.js |
| nearSimples | 19615 | 12 | — | 0260-volume.js |
| nearSimple | 19627 | 1 | — | 0260-volume.js |
| shiftSq | 19629 | 1 | — | 0260-volume.js |
| encValues | 19631 | 1 | — | 0260-volume.js |
| encRound | 19633 | 39 | — | 0260-volume.js |
| encRect | 19674 | 33 | — | 0260-volume.js |
| encSum | 19709 | 28 | — | 0260-volume.js |
| encNumeric | 19739 | 6 | — | 0260-volume.js |
| encText | 19746 | 12 | — | 0260-volume.js |
| encExpr | 19760 | 13 | — | 0260-volume.js |
| encIntegral | 19775 | 20 | — | 0260-volume.js |
| encRegion | 19798 | 34 | — | 0260-volume.js |
| computeEnclosed | 19833 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19923 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19924 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19937 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19949 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19970 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19972 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20072 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20145 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20162 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20162 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20164 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20172 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20187 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20195 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20201 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20236 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20246 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20258 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20342 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20348 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20357 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20436 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20438 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20447 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20472 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20503 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20569 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20589 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20602 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20613 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20614 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20620 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20678 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20679 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20679 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20680 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20681 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20682 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20683 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20720 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20734 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20735 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20741 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20765 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20774 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20809 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20816 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20819 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20826 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20844 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20851 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20879 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20885 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20886 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21076 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21089 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21139 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21147 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21163 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21197 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21215 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21216 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21223 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21229 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21241 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21246 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21261 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21280 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21301 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21351 | 10 | — | 0290-3d-plot-1.js |
| labText | 21362 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21365 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21366 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21377 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21392 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21397 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21416 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21431 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21460 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21462 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21464 | 1 | — | 0290-3d-plot-1.js |
| digits | 21466 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21476 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21480 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21487 | 29 | — | 0290-3d-plot-1.js |
| digText | 21517 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21526 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21528 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21530 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21534 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21546 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21626 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21635 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21651 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21658 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21831 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21858 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21887 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21908 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21920 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21933 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21946 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22004 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22007 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22036 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22114 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22145 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22186 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22231 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22238 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22244 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22253 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22258 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22264 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22265 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22266 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22270 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22271 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22272 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22280 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22332 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22356 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22413 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22443 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22476 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22500 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22507 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22566 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22573 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22784 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22803 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22846 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22849 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22850 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22852 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22856 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22862 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22977 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23026 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23046 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23181 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23194 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23251 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23372 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23537 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23580 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23781 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23802 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23804 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23815 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23834 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23865 | 1 | — | 0310-3d-plot-3.js |
| pp | 23867 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23870 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23877 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23887 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23894 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23932 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23972 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23980 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23987 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24017 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24019 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24026 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24043 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24057 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24132 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24247 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24317 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24346 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24399 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24424 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24483 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24495 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24747 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24751 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25538 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25551 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25572 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25603 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25823 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25824 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25826 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25835 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25836 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25838 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25841 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25842 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25848 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25859 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25860 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25873 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25906 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25920 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25940 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25963 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25987 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26007 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26024 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26029 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26035 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26049 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26050 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26067 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26093 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26107 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26131 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26144 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26171 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26714 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26720 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26724 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26725 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26726 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26732 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26751 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26809 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26813 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26819 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26827 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26840 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27045 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27102 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27105 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27108 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27109 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27110 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27136 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27143 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27155 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27164 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27184 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27207 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27213 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27217 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27236 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27274 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27318 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27352 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27354 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27355 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27361 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27363 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27375 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27388 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27400 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27411 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27430 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27443 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27465 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27472 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27484 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27489 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27534 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27562 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27577 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27625 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27873 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27898 | 14 | — | 0380-user-definitions.js |
| noteNames | 27913 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27932 | 8 | — | 0380-user-definitions.js |
| noArgument | 27941 | 1 | — | 0380-user-definitions.js |
| savedForm | 27943 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27948 | 30 | — | 0380-user-definitions.js |
| renameDef | 27982 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27993 | 5 | — | 0380-user-definitions.js |
| defsNow | 28031 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28037 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28053 | 1 | — | 0380-user-definitions.js |
| openDefs | 28054 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28209 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28217 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28236 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28264 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28274 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28275 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28284 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28295 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28305 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28349 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28370 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28382 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28395 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28408 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28409 | 28 | — | 0400-history-search-selection.js |
| selKey | 28442 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28443 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28467 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28492 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28500 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28529 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28537 | 12 | — | 0400-history-search-selection.js |
| selMore | 28549 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28622 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28627 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28639 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28640 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28656 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28665 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28695 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28709 | 7 | — | 0410-memory-keys.js |
| showMemory | 28716 | 10 | — | 0410-memory-keys.js |
| memOp | 28732 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28751 | 1 | — | 0410-memory-keys.js |
| memRecall | 28760 | 3 | — | 0410-memory-keys.js |
| memAdd | 28765 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28835 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28849 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28866 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28871 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28888 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28898 | 5 | — | 0420-what-is-new.js |
| CARDS | 28905 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28913 | 5 | — | 0420-what-is-new.js |
| closeNews | 28920 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28921 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28965 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28988 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28989 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28992 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29003 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29005 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29033 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29039 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29047 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29052 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29061 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29111 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29113 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29129 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29139 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29149 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29157 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29159 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29180 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29202 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29220 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29229 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29246 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29249 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29255 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29264 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29274 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29285 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29310 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29314 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29321 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29342 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29343 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29357 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29363 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29369 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29384 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29488 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29495 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29523 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29529 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29538 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29545 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29552 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29558 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29563 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29568 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29569 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29570 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29579 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29584 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29595 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29602 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29626 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29629 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29646 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29677 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29687 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29692 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29695 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29698 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29702 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29713 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29732 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29954 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29971 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29973 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29981 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29985 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29992 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30001 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30008 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30015 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30038 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30039 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30043 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30055 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30069 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30131 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30164 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30251 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30264 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30301 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30303 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30305 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30308 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30315 | 1 | — | 0440-everyday-calculations.js |
| grown | 30318 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30320 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30399 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30401 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30440 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30447 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30449 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30450 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30452 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30452 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30454 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30456 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30459 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30463 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30463 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30465 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30466 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30467 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30469 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30471 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30484 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30488 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30489 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30493 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30552 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30562 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30572 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30670 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30744 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30793 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30870 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30914 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30924 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30984 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30991 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30993 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31013 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31014 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31015 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31017 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31020 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31021 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31067 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31082 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31086 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31092 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31098 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31145 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31161 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31163 | 5 | — | 0460-statistics-1.js |
| statNum | 31169 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31184 | 5 | — | 0460-statistics-1.js |
| statVal | 31193 | 4 | — | 0460-statistics-1.js |
| statPlain | 31205 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31216 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31228 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31240 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31253 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31260 | 4 | — | 0460-statistics-1.js |
| statMedian | 31270 | 1 | — | 0460-statistics-1.js |
| statSum | 31274 | 5 | — | 0460-statistics-1.js |
| statOne | 31280 | 17 | — | 0460-statistics-1.js |
| allSame | 31300 | 1 | — | 0460-statistics-1.js |
| statLine | 31303 | 17 | — | 0460-statistics-1.js |
| statR2 | 31322 | 10 | — | 0460-statistics-1.js |
| statModels | 31333 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31450 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31464 | 1 | — | 0460-statistics-1.js |
| notePut | 31465 | 1 | — | 0460-statistics-1.js |
| noteSum | 31466 | 1 | — | 0460-statistics-1.js |
| cellPut | 31469 | 1 | — | 0460-statistics-1.js |
| cellSum | 31470 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31471 | 21 | — | 0460-statistics-1.js |
| slipKey | 31520 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31522 | 155 | — | 0460-statistics-1.js |
| importDecode | 31694 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31712 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31733 | 7 | — | 0460-statistics-1.js |
| importParse | 31741 | 33 | — | 0460-statistics-1.js |
| importFailText | 31774 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31788 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31803 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31879 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31903 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31909 | 2 | — | 0460-statistics-1.js |
| noteWord | 31913 | 1 | — | 0460-statistics-1.js |
| noteUses | 31915 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31929 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32619 | 9 | — | 0470-statistics-2.js |
| DISTS | 32629 | 7 | — | 0470-statistics-2.js |
| distCheck | 32638 | 7 | — | 0470-statistics-2.js |
| distPdf | 32646 | 14 | — | 0470-statistics-2.js |
| distMoments | 32681 | 7 | — | 0470-statistics-2.js |
| distRange | 32688 | 8 | — | 0470-statistics-2.js |
| distExpr | 32702 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32717 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32737 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32780 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32808 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32824 | 8 | — | 0470-statistics-2.js |
| tickNum | 32832 | 1 | — | 0470-statistics-2.js |
| binStep | 32836 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32847 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32849 | 1 | — | 0470-statistics-2.js |
| statsNow | 32855 | 1 | — | 0470-statistics-2.js |
| statsWith | 32862 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32874 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32897 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32911 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33665 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33671 | 5 | — | 0470-statistics-2.js |
| unitKind | 33686 | 1 | — | 0470-statistics-2.js |
| convUnits | 33689 | 1 | — | 0470-statistics-2.js |
| unitShort | 33691 | 1 | — | 0470-statistics-2.js |
| unitName | 33693 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33695 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33696 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33698 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33700 | 4 | — | 0470-statistics-2.js |
| plainText | 33710 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33712 | 6 | — | 0470-statistics-2.js |
| currencySign | 33719 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33726 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33732 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33734 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33737 | 1 | — | 0470-statistics-2.js |
| unitParts | 33739 | 12 | — | 0470-statistics-2.js |
| unitWords | 33752 | 1 | — | 0470-statistics-2.js |
| unitFind | 33754 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33776 | 33 | — | 0470-statistics-2.js |
| openConverter | 33811 | 5 | — | 0470-statistics-2.js |
| convertPane | 33823 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33830 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34292 | 6 | — | 0480-tools-1.js |
| toolTexts | 34303 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34316 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34325 | 4 | — | 0480-tools-1.js |
| toolMoment | 34334 | 1 | — | 0480-tools-1.js |
| toolCopy | 34335 | 1 | — | 0480-tools-1.js |
| toolKeep | 34336 | 1 | — | 0480-tools-1.js |
| toolMemo | 34338 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34339 | 1 | — | 0480-tools-1.js |
| itApi | 34340 | 8 | — | 0480-tools-1.js |
| loadCAD | 34349 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34355 | 4 | — | 0480-tools-1.js |
| cadApi | 34359 | 12 | — | 0480-tools-1.js |
| openCAD | 34371 | 4 | — | 0480-tools-1.js |
| pickCad | 34377 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34402 | 8 | — | 0480-tools-1.js |
| cadArrived | 34410 | 26 | — | 0480-tools-1.js |
| loadAR | 34437 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34440 | 4 | — | 0480-tools-1.js |
| arApi | 34446 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34453 | 3 | — | 0480-tools-1.js |
| loadTech | 34459 | 4 | — | 0480-tools-1.js |
| jsonOf | 34463 | 1 | — | 0480-tools-1.js |
| techApi | 34464 | 23 | — | 0480-tools-1.js |
| openTech | 34487 | 3 | — | 0480-tools-1.js |
| openToolLine | 34491 | 1 | — | 0480-tools-1.js |
| itKindOf | 34496 | 17 | — | 0480-tools-1.js |
| itWork | 34513 | 4 | — | 0480-tools-1.js |
| itPreview | 34518 | 8 | — | 0480-tools-1.js |
| itCommit | 34527 | 13 | — | 0480-tools-1.js |
| updateItBand | 34543 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34559 | 3 | — | 0480-tools-1.js |
| useTool | 34562 | 11 | — | 0480-tools-1.js |
| toolRow | 34573 | 5 | — | 0480-tools-1.js |
| openTools | 34578 | 58 | — | 0480-tools-1.js |
| PH_CATS | 34645 | 2 | — | 0480-tools-1.js |
| PV | 34648 | 23 | — | 0480-tools-1.js |
| PHYS | 34673 | 146 | — | 0480-tools-1.js |
| sigDigits | 34820 | 8 | — | 0480-tools-1.js |
| sigRound | 34832 | 17 | — | 0480-tools-1.js |
| unitShow | 34850 | 1 | — | 0480-tools-1.js |
| supNum | 34851 | 1 | — | 0480-tools-1.js |
| unitDim | 34854 | 8 | — | 0480-tools-1.js |
| closedExpr | 34865 | 1 | — | 0480-tools-1.js |
| physValue | 34866 | 16 | — | 0480-tools-1.js |
| physParse | 34883 | 6 | — | 0480-tools-1.js |
| physAsk | 34902 | 1 | — | 0480-tools-1.js |
| physGate | 34904 | 21 | — | 0480-tools-1.js |
| physSolve | 34925 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34977 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35174 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35175 | 1 | — | 0480-tools-1.js |
| prRng | 35178 | 5 | — | 0480-tools-1.js |
| prGcd | 35183 | 1 | — | 0480-tools-1.js |
| prQ | 35184 | 1 | — | 0480-tools-1.js |
| prQtext | 35185 | 1 | — | 0480-tools-1.js |
| prPoly | 35188 | 9 | — | 0480-tools-1.js |
| prMake | 35198 | 75 | — | 0480-tools-1.js |
| prSteps | 35274 | 1 | — | 0480-tools-1.js |
| prAsk | 35275 | 6 | — | 0480-tools-1.js |
| prAnswer | 35282 | 8 | — | 0480-tools-1.js |
| prParts | 35291 | 7 | — | 0480-tools-1.js |
| prJudge | 35299 | 23 | — | 0480-tools-1.js |
| prHint | 35323 | 11 | — | 0480-tools-1.js |
| prRedo | 35334 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35335 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35336 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35340 | 2 | — | 0480-tools-1.js |
| prIsIT | 35342 | 1 | — | 0480-tools-1.js |
| prSub | 35343 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35344 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35345 | 76 | — | 0480-tools-1.js |
| prAskIT | 35421 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35447 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35459 | 18 | — | 0480-tools-1.js |
| prHintIT | 35478 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35506 | 32 | — | 0480-tools-1.js |
| itGoName | 35654 | 6 | — | 0490-tools-2.js |
| itGo | 35660 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35665 | 23 | — | 0490-tools-2.js |
| openITIndex | 35688 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35702 | 13 | — | 0490-tools-2.js |
| prPrint | 35715 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35725 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35835 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35919 | 1 | — | 0490-tools-2.js |
| cardOf | 35928 | 1 | — | 0490-tools-2.js |
| levelName | 35929 | 1 | — | 0490-tools-2.js |
| openLearn | 35930 | 31 | — | 0490-tools-2.js |
| cardGraph | 35962 | 37 | — | 0490-tools-2.js |
| cardExample | 36003 | 18 | — | 0490-tools-2.js |
| cardSection | 36021 | 1 | — | 0490-tools-2.js |
| symLearned | 36038 | 1 | — | 0490-tools-2.js |
| symDictInto | 36039 | 25 | — | 0490-tools-2.js |
| symExample | 36068 | 7 | — | 0490-tools-2.js |
| symSlider | 36076 | 28 | — | 0490-tools-2.js |
| openSymCard | 36105 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36132 | 33 | — | 0490-tools-2.js |
| openCard | 36166 | 34 | — | 0490-tools-2.js |
| autoArgs | 36201 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36202 | 27 | — | 0490-tools-2.js |
| keyWhere | 36233 | 8 | — | 0490-tools-2.js |
| howShown | 36241 | 1 | — | 0490-tools-2.js |
| howGo | 36242 | 1 | — | 0490-tools-2.js |
| howRow | 36243 | 9 | — | 0490-tools-2.js |
| cardForLine | 36253 | 24 | — | 0490-tools-2.js |
| cardKeys | 36278 | 1 | — | 0490-tools-2.js |
| cardHow | 36283 | 7 | — | 0490-tools-2.js |
| lsE | 36291 | 1 | — | 0490-tools-2.js |
| lsS | 36292 | 1 | — | 0490-tools-2.js |
| ownText | 36294 | 1 | — | 0490-tools-2.js |
| lessonFill | 36305 | 10 | — | 0490-tools-2.js |
| prHow | 36317 | 1 | — | 0490-tools-2.js |
| unitSheet | 36320 | 10 | — | 0490-tools-2.js |
| newestLine | 36333 | 1 | — | 0490-tools-2.js |
| openToolId | 36334 | 1 | — | 0490-tools-2.js |
| open3dTry | 36335 | 7 | — | 0490-tools-2.js |
| needLine | 36342 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36343 | 36 | — | 0490-tools-2.js |
| openAppCard | 36379 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36398 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36403 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36411 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36423 | 8 | — | 0500-lists.js |
| openLists | 36431 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36455 | 2 | — | 0510-result-actions.js |
| copyActs | 36457 | 1 | — | 0510-result-actions.js |
| valueSheet | 36458 | 6 | — | 0510-result-actions.js |
| resultSheet | 36472 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36485 | 7 | — | 0510-result-actions.js |
| keepResult | 36500 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36510 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36686 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36894 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36936 | 1 | — | 0520-settings.js |
| updateChips | 36937 | 12 | — | 0520-settings.js |
| fitBar | 36957 | 6 | — | 0520-settings.js |
| fitEntry | 36982 | 27 | — | 0520-settings.js |
| fieldInSight | 37011 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37021 | 10 | — | 0520-settings.js |
| precisionOther | 37032 | 6 | — | 0520-settings.js |
| cycle | 37038 | 7 | — | 0520-settings.js |
| quickNow | 37049 | 1 | — | 0520-settings.js |
| quickSheet | 37050 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37072 | 6 | — | 0520-settings.js |
| saveSettings | 37083 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37101 | 5 | — | 0530-about.js |
| shareApp | 37107 | 6 | — | 0530-about.js |
| sendFeedback | 37115 | 9 | — | 0530-about.js |
| openAbout | 37124 | 51 | — | 0530-about.js |
| loadLicenses | 37176 | 10 | — | 0530-about.js |
| openLicenses | 37186 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37215 | 1 | — | 0540-pro.js |
| proPrompt | 37221 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37258 | 5 | — | 0540-pro.js |
| openTerms | 37266 | 1 | — | 0540-pro.js |
| cautionLine | 37272 | 4 | — | 0540-pro.js |
| joinSentences | 37277 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37282 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37294 | 1 | — | 0540-pro.js |
| PRO_LINE | 37296 | 24 | — | 0540-pro.js |
| PRO_INFO | 37321 | 32 | — | 0540-pro.js |
| proFeatures | 37357 | 7 | — | 0540-pro.js |
| proIco | 37387 | 6 | — | 0540-pro.js |
| freeFeatures | 37394 | 6 | — | 0540-pro.js |
| openPro | 37400 | 7 | — | 0540-pro.js |
| proStrip | 37411 | 18 | — | 0540-pro.js |
| fillPro | 37429 | 78 | — | 0540-pro.js |
| buyPro | 37507 | 4 | — | 0540-pro.js |
| restorePro | 37511 | 5 | — | 0540-pro.js |
| proChanged | 37517 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37533 | 30 | — | 0550-export.js |
| plainNumber | 37568 | 4 | — | 0550-export.js |
| clearHistImport | 37580 | 4 | histImport | 0550-export.js |
| importHistory | 37584 | 6 | histImport | 0550-export.js |
| csvContext | 37605 | 6 | — | 0550-export.js |
| readContext | 37611 | 13 | — | 0550-export.js |
| mapSnapshot | 37624 | 1 | — | 0550-export.js |
| fitFormOk | 37629 | 1 | — | 0550-export.js |
| histArith | 37630 | 1 | — | 0550-export.js |
| histValueOk | 37631 | 1 | — | 0550-export.js |
| saysExact | 37634 | 1 | — | 0550-export.js |
| keptValueOk | 37635 | 1 | — | 0550-export.js |
| histDec | 37643 | 1 | — | 0550-export.js |
| histKindCell | 37651 | 1 | — | 0550-export.js |
| histValueCell | 37659 | 1 | — | 0550-export.js |
| histSolFits | 37662 | 9 | — | 0550-export.js |
| histValueFits | 37674 | 21 | — | 0550-export.js |
| histToolFromFile | 37699 | 15 | — | 0550-export.js |
| exprForm | 37718 | 1 | — | 0550-export.js |
| histKeyExpr | 37719 | 1 | — | 0550-export.js |
| histFromComma | 37721 | 7 | — | 0550-export.js |
| histFromFile | 37732 | 6 | — | 0550-export.js |
| histExprFromFile | 37741 | 4 | — | 0550-export.js |
| histMinute | 37747 | 1 | — | 0550-export.js |
| histFileSame | 37760 | 23 | — | 0550-export.js |
| histAnswerKey | 37786 | 6 | — | 0550-export.js |
| histSameLine | 37795 | 2 | — | 0550-export.js |
| renumberRead | 37801 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37816 | 6 | — | 0550-export.js |
| parseHistoryFile | 37823 | 98 | — | 0550-export.js |
| histCsvKey | 37946 | 1 | — | 0550-export.js |
| readHistoryFile | 37955 | 85 | histPinned | 0550-export.js |
| historyFileText | 38044 | 1 | — | 0550-export.js |
| exportHistory | 38047 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38071 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38076 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38084 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38094 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38100 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38109 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38127 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38157 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38180 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38192 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38203 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38241 | 7 | — | 0570-back-pause.js |
| resetKeys | 38252 | 5 | — | 0570-back-pause.js |
| resetSheet | 38257 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38282 | 12 | — | 0570-back-pause.js |
| undoReady | 38296 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38300 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38302 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38305 | 7 | — | 0570-back-pause.js |
| resetAll | 38312 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38342 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38351 | 23 | — | 0570-back-pause.js |
| defsOf | 38374 | 1 | — | 0570-back-pause.js |
| namesGone | 38376 | 10 | — | 0570-back-pause.js |
| putBackLater | 38389 | 7 | — | 0570-back-pause.js |
| lostSheet | 38398 | 10 | — | 0570-back-pause.js |
| resetUndo | 38408 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38469 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38478 | 4 | — | 0570-back-pause.js |
| plainObj | 38482 | 1 | — | 0570-back-pause.js |
| keptInner | 38484 | 1 | — | 0570-back-pause.js |
| nameOk | 38486 | 1 | — | 0570-back-pause.js |
| textOk | 38487 | 1 | — | 0570-back-pause.js |
| defVarOk | 38488 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38489 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38492 | 2 | — | 0570-back-pause.js |
| backupValue | 38495 | 57 | — | 0570-back-pause.js |
| backupCheck | 38555 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38604 | 4 | — | 0570-back-pause.js |
| utf8Size | 38629 | 10 | — | 0570-back-pause.js |
| megabytes | 38639 | 1 | — | 0570-back-pause.js |
| groupedInt | 38640 | 1 | — | 0570-back-pause.js |
| backupOver | 38642 | 35 | — | 0570-back-pause.js |
| backupData | 38678 | 24 | — | 0570-back-pause.js |
| backupExport | 38702 | 31 | — | 0570-back-pause.js |
| backupSaved | 38734 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38748 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38766 | 13 | — | 0570-back-pause.js |
| backupArrived | 38780 | 7 | — | 0570-back-pause.js |
| backupSheet | 38788 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38818 | 1 | — | 0570-back-pause.js |
| defineEach | 38820 | 13 | — | 0570-back-pause.js |
| backupApply | 38833 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38884 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38885 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38918 | 3 | — | 0580-boot.js |
| activeSkin | 38921 | 1 | — | 0580-boot.js |
| skinFace | 38923 | 6 | — | 0580-boot.js |
| openSettingAt | 38930 | 8 | — | 0580-boot.js |
| openThemes | 38939 | 5 | — | 0580-boot.js |
| closeSkinTip | 38949 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38950 | 21 | skinTip | 0580-boot.js |
| tellBars | 38974 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38984 | 7 | — | 0580-boot.js |
| addKeyHint | 38992 | 4 | — | 0580-boot.js |
| syncKeyHints | 38996 | 6 | — | 0580-boot.js |
| fitKeyHints | 39004 | 13 | — | 0580-boot.js |
| applyTheme | 39018 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39049 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39074 | 19 | — | 0580-boot.js |
| chooseLanguage | 39096 | 5 | — | 0580-boot.js |
| langAutoLabel | 39102 | 5 | — | 0580-boot.js |
| langAutoNote | 39107 | 1 | — | 0580-boot.js |
| setLanguage | 39108 | 25 | — | 0580-boot.js |
| boot | 39157 | 29 | — | 0580-boot.js |
| startupMark | 39191 | 8 | — | 0580-boot.js |
| startEngine | 39199 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
