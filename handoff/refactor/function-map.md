# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,545、ページの関数の一番上の関数 1,815、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24905 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33098 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32116 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26325 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5870 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34021 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24649 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27780 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29919 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14975 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36887 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18357 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26995 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23734 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9853 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21040 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35171 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22727 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21812 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18580 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12377 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23526 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31709 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28209 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19144 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34866 | 146 | tools | 0480-tools-1.js |
| revShells | 17836 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18100 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5166 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15679 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12547 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1932 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2927 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1753 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11595 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1939 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2432 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28390 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8965 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2894 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28503 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31988 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1936 | 60 | 2 | keepLine, releaseKept |
| histSel | 1913 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1941 | 8 | 2 | liveCell, liveCellOff |
| page | 2223 | 8 | 2 | setPage, settingsChanged |
| sugData | 13715 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1915 | 5 | 2 | memAdd, memOp |
| backupTip | 39087 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1913 | 4 | 2 | closeNews, showNews |
| fromBand | 1942 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5792 | 4 | 2 | commit, commitWork |
| stopping | 5792 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39152 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1913 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1941 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2012 | 2 | 2 | autoFold, foldKeys |
| refitT | 902 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 988 | 1 | 2 | openSettings, saveSettings |
| livePending | 1940 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3697 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5792 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13036 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13715 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37781 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38395 | 1 | 2 | fileSaved, saveText |
| S | 951 | 81 | 1 | openSettings |
| NF | 1020 | 46 | 1 | applyNumFmt |
| commaMode | 1020 | 30 | 1 | applyNumFmt |
| engineReady | 3697 | 13 | 1 | tryEngine |
| ansNos | 1771 | 10 | 1 | setAnsNos |
| PRO | 1311 | 6 | 1 | proChanged |
| dualKeys | 2432 | 6 | 1 | applyDualKeys |
| keysFolded | 2476 | 6 | 1 | foldKeys |
| rpnKeys | 2387 | 5 | 1 | buildKeypad |
| histTouching | 1955 | 4 | 1 | histTouchEnd |
| digitsSeen | 29335 | 4 | 1 | digitsMark |
| histReveal | 1945 | 3 | 1 | revealHistLine |
| pinch | 2072 | 3 | 1 | bindPinch |
| engineName | 37293 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1940 | 2 | 1 | showPreview |
| progEl | 2604 | 2 | 1 | progBand |
| rpnEl | 2804 | 2 | 1 | rpnPaint |
| previewTimer | 3697 | 2 | 1 | exprChanged |
| busyTimer | 5792 | 2 | 1 | commitWork |
| flashTimer | 6163 | 2 | 1 | flashRecorded |
| iRad | 16090 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 598 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 880 | 1 | — | 0040-settings.js |
| clampText | 881 | 1 | — | 0040-settings.js |
| textFactor | 882 | 1 | — | 0040-settings.js |
| textScale | 883 | 1 | — | 0040-settings.js |
| histScale | 884 | 1 | — | 0040-settings.js |
| wrapMode | 892 | 1 | — | 0040-settings.js |
| wrapChars | 893 | 1 | — | 0040-settings.js |
| applyWrap | 894 | 5 | — | 0040-settings.js |
| applyTextSize | 903 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 919 | 5 | refitT | 0040-settings.js |
| setTextFactor | 926 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1002 | 4 | — | 0050-number-format.js |
| localeFormat | 1009 | 11 | — | 0050-number-format.js |
| groupLike | 1027 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1042 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1084 | 14 | — | 0050-number-format.js |
| isDigit | 1098 | 1 | — | 0050-number-format.js |
| dotInComma | 1100 | 1 | — | 0050-number-format.js |
| ungroupDots | 1106 | 5 | — | 0050-number-format.js |
| unApart | 1114 | 1 | — | 0050-number-format.js |
| toInternal | 1115 | 12 | — | 0050-number-format.js |
| basedPoint | 1128 | 1 | — | 0050-number-format.js |
| toDisplay | 1133 | 1 | — | 0050-number-format.js |
| answerDisplay | 1135 | 1 | — | 0050-number-format.js |
| withSigns | 1136 | 7 | — | 0050-number-format.js |
| displayed | 1143 | 8 | — | 0050-number-format.js |
| mathSource | 1168 | 13 | — | 0050-number-format.js |
| commaMath | 1182 | 17 | — | 0050-number-format.js |
| decSign | 1200 | 1 | — | 0050-number-format.js |
| digitSpaces | 1212 | 27 | — | 0050-number-format.js |
| groupedRun | 1242 | 11 | — | 0050-number-format.js |
| barsProblem | 1256 | 5 | — | 0050-number-format.js |
| formatProblem | 1262 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1312 | 8 | — | 0060-pro.js |
| proOffered | 1320 | 1 | — | 0060-pro.js |
| hasPro | 1321 | 1 | — | 0060-pro.js |
| proGate | 1392 | 6 | — | 0060-pro.js |
| maxPrecision | 1398 | 1 | — | 0060-pro.js |
| try3dLeft | 1408 | 4 | — | 0060-pro.js |
| can3d | 1412 | 1 | — | 0060-pro.js |
| may3d | 1414 | 1 | — | 0060-pro.js |
| open3dOk | 1416 | 6 | — | 0060-pro.js |
| startTry3d | 1422 | 6 | — | 0060-pro.js |
| endTry3d | 1429 | 7 | — | 0060-pro.js |
| showTry3d | 1436 | 1 | — | 0060-pro.js |
| trycadLeft | 1441 | 1 | — | 0060-pro.js |
| trycadMark | 1445 | 1 | — | 0060-pro.js |
| trycadWasOn | 1446 | 1 | — | 0060-pro.js |
| cadOk | 1447 | 12 | — | 0060-pro.js |
| endTrycad | 1459 | 6 | — | 0060-pro.js |
| left3d | 1467 | 6 | — | 0060-pro.js |
| reviewApi | 1497 | 4 | — | 0060-pro.js |
| reviewRec | 1501 | 1 | — | 0060-pro.js |
| installTime | 1509 | 6 | — | 0060-pro.js |
| reviewWhy | 1516 | 22 | — | 0060-pro.js |
| reviewMoment | 1539 | 6 | — | 0060-pro.js |
| askReview | 1545 | 6 | — | 0060-pro.js |
| reviewNote | 1551 | 1 | — | 0060-pro.js |
| noteUse | 1557 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1562 | 9 | — | 0060-pro.js |
| reviewDone | 1572 | 7 | — | 0060-pro.js |
| decimalsOnly | 1586 | 1 | — | 0060-pro.js |
| withFraction | 1588 | 1 | — | 0060-pro.js |
| optsFor | 1589 | 4 | — | 0060-pro.js |
| addNotes | 1596 | 4 | — | 0060-pro.js |
| exactBeside | 1603 | 4 | — | 0060-pro.js |
| plainerForms | 1607 | 19 | — | 0060-pro.js |
| engineOpts | 1626 | 7 | — | 0060-pro.js |
| timeLimit | 1658 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1676 | 14 | — | 0070-history.js |
| histLineCheck | 1718 | 16 | — | 0070-history.js |
| validAnsNo | 1734 | 1 | — | 0070-history.js |
| histNoOf | 1752 | 1 | — | 0070-history.js |
| numberLines | 1755 | 6 | histNo | 0070-history.js |
| ansSkip | 1770 | 1 | — | 0070-history.js |
| setAnsNos | 1779 | 4 | ansNos | 0070-history.js |
| ansOf | 1785 | 13 | — | 0070-history.js |
| ansFollowHistory | 1800 | 9 | — | 0070-history.js |
| ansOfNow | 1810 | 7 | — | 0070-history.js |
| keepAsAns | 1819 | 15 | — | 0070-history.js |
| ansAgain | 1834 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1857 | 6 | — | 0070-history.js |
| ansNowAt | 1864 | 6 | — | 0070-history.js |
| toAsk | 1885 | 1 | — | 0070-history.js |
| askUses | 1886 | 16 | — | 0070-history.js |
| saveHistoryNow | 1903 | 1 | — | 0070-history.js |
| trimHistory | 1906 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1966 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1972 | 1 | — | 0080-elements-1.js |
| histUser | 1973 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1974 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2000 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2015 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2026 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2048 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2054 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2073 | 1 | — | 0080-elements-1.js |
| pinchApply | 2076 | 9 | — | 0080-elements-1.js |
| freezeLong | 2089 | 9 | — | 0080-elements-1.js |
| thawLong | 2098 | 1 | — | 0080-elements-1.js |
| bindPinch | 2099 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2209 | 1 | — | 0080-elements-1.js |
| makeKey | 2248 | 46 | — | 0080-elements-1.js |
| bindPress | 2297 | 25 | — | 0080-elements-1.js |
| openVarPop | 2325 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2337 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2343 | 1 | — | 0080-elements-1.js |
| symPage | 2347 | 23 | — | 0080-elements-1.js |
| symFields | 2371 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2388 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2434 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2457 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2458 | 12 | — | 0080-elements-1.js |
| foldKeys | 2477 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2493 | 35 | — | 0080-elements-1.js |
| setPage | 2528 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2541 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2554 | 9 | — | 0080-elements-1.js |
| progOn | 2574 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2575 | 4 | — | 0080-elements-1.js |
| progType | 2580 | 7 | — | 0080-elements-1.js |
| progInt | 2588 | 5 | — | 0080-elements-1.js |
| progParts | 2593 | 11 | — | 0080-elements-1.js |
| progBand | 2605 | 10 | progEl | 0080-elements-1.js |
| progSave | 2615 | 1 | — | 0080-elements-1.js |
| rpnClean | 2631 | 10 | — | 0080-elements-1.js |
| rpnItem | 2642 | 8 | — | 0080-elements-1.js |
| rpnLine | 2651 | 1 | — | 0080-elements-1.js |
| rpnFill | 2653 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2660 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2667 | 1 | — | 0080-elements-1.js |
| rpnSave | 2669 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2670 | 1 | — | 0080-elements-1.js |
| rpnKey | 2674 | 7 | — | 0080-elements-1.js |
| rpnArg | 2684 | 14 | — | 0080-elements-1.js |
| rpnWork | 2701 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2711 | 1 | — | 0080-elements-1.js |
| rpnTake | 2712 | 16 | — | 0080-elements-1.js |
| rpnOp | 2728 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2753 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2764 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2775 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2781 | 7 | — | 0080-elements-1.js |
| rpnShown | 2792 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2805 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2834 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2837 | 6 | — | 0080-elements-1.js |
| progRefresh | 2844 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2849 | 37 | — | 0080-elements-1.js |
| offerUndo | 2895 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2900 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2918 | 6 | — | 0080-elements-1.js |
| nfOpts | 2928 | 1 | — | 0080-elements-1.js |
| tgt | 2932 | 1 | — | 0080-elements-1.js |
| boxed | 2932 | 1 | — | 0080-elements-1.js |
| targetChanged | 2935 | 1 | — | 0080-elements-1.js |
| boxSelected | 2937 | 1 | — | 0080-elements-1.js |
| stepOver | 2939 | 1 | — | 0080-elements-1.js |
| insert | 2940 | 34 | — | 0080-elements-1.js |
| naturalKey | 2979 | 17 | — | 0080-elements-1.js |
| naturalMove | 2998 | 11 | — | 0080-elements-1.js |
| mlOn | 3017 | 1 | — | 0080-elements-1.js |
| mlSetup | 3028 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3059 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3061 | 1 | — | 0080-elements-1.js |
| mlFromField | 3065 | 22 | — | 0080-elements-1.js |
| mlPlain | 3087 | 5 | — | 0080-elements-1.js |
| mlChanged | 3094 | 9 | — | 0080-elements-1.js |
| mlText | 3103 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3104 | 2 | — | 0080-elements-1.js |
| mlWords | 3107 | 5 | — | 0080-elements-1.js |
| mlInsert | 3113 | 14 | — | 0080-elements-1.js |
| mlAction | 3128 | 8 | — | 0080-elements-1.js |
| action | 3136 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3226 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3345 | 14 | — | 0080-elements-1.js |
| autosize | 3359 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3381 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3388 | 15 | — | 0080-elements-1.js |
| revealX | 3403 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3426 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3461 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3462 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3498 | 1 | — | 0086-key-modes.js |
| kmParen | 3500 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3506 | 5 | — | 0086-key-modes.js |
| kmBuild | 3511 | 12 | — | 0086-key-modes.js |
| firstModes | 3524 | 5 | — | 0086-key-modes.js |
| kmTitle | 3537 | 1 | — | 0086-key-modes.js |
| kmChoose | 3538 | 5 | — | 0086-key-modes.js |
| kmSet | 3543 | 4 | — | 0086-key-modes.js |
| kmSync | 3548 | 23 | — | 0086-key-modes.js |
| kmLeave | 3572 | 1 | — | 0086-key-modes.js |
| focusExpr | 3573 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3587 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3606 | 9 | — | 0090-elements-2.js |
| givenExpr | 3622 | 43 | — | 0090-elements-2.js |
| stopped | 3666 | 1 | — | 0090-elements-2.js |
| partOnly | 3668 | 14 | — | 0090-elements-2.js |
| leftOver | 3683 | 4 | — | 0090-elements-2.js |
| normalizeField | 3687 | 7 | — | 0090-elements-2.js |
| noteField | 3704 | 9 | — | 0090-elements-2.js |
| stepField | 3713 | 13 | — | 0090-elements-2.js |
| syncTyping | 3728 | 1 | — | 0090-elements-2.js |
| exprChanged | 3729 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3750 | 1 | — | 0090-elements-2.js |
| asRead | 3751 | 1 | — | 0090-elements-2.js |
| treeProblem | 3759 | 28 | — | 0090-elements-2.js |
| isOpen | 3788 | 1 | — | 0090-elements-2.js |
| updateMathView | 3792 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3825 | 9 | — | 0090-elements-2.js |
| mathMarks | 3837 | 9 | — | 0090-elements-2.js |
| naturalSource | 3852 | 8 | — | 0090-elements-2.js |
| revealAt | 3860 | 10 | — | 0090-elements-2.js |
| revealIn | 3871 | 5 | — | 0090-elements-2.js |
| inputNotes | 3922 | 72 | — | 0090-elements-2.js |
| withNotes | 3996 | 10 | — | 0090-elements-2.js |
| previewFor | 4008 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4033 | 9 | — | 0090-elements-2.js |
| previewRefs | 4045 | 9 | — | 0090-elements-2.js |
| stopPreview | 4056 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4057 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4096 | 17 | — | 0090-elements-2.js |
| resultOf | 4115 | 1 | — | 0090-elements-2.js |
| shownText | 4116 | 6 | — | 0090-elements-2.js |
| displayResult | 4122 | 7 | — | 0090-elements-2.js |
| typedAgain | 4133 | 5 | — | 0090-elements-2.js |
| copyResultText | 4138 | 5 | — | 0090-elements-2.js |
| latexOf | 4146 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4180 | 20 | — | 0090-elements-2.js |
| ungroupText | 4202 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4208 | 4 | — | 0090-elements-2.js |
| resultText | 4212 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4223 | 40 | — | 0090-elements-2.js |
| supText | 4276 | 1 | — | 0090-elements-2.js |
| topApprox | 4278 | 13 | — | 0090-elements-2.js |
| answerWords | 4294 | 6 | — | 0090-elements-2.js |
| resultLines | 4301 | 7 | — | 0090-elements-2.js |
| hasUnits | 4309 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4317 | 7 | — | 0090-elements-2.js |
| numberNodes | 4327 | 41 | — | 0090-elements-2.js |
| plainInto | 4369 | 14 | — | 0090-elements-2.js |
| groupText | 4389 | 14 | — | 0090-elements-2.js |
| mathWords | 4407 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4471 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4502 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4539 | 7 | — | 0090-elements-2.js |
| showResult | 4546 | 20 | — | 0090-elements-2.js |
| showReply | 4566 | 1 | — | 0090-elements-2.js |
| fitLines | 4569 | 34 | — | 0090-elements-2.js |
| isMathWord | 4606 | 1 | — | 0090-elements-2.js |
| mathResult | 4609 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4823 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4824 | 6 | — | 0090-elements-2.js |
| argName | 4910 | 8 | — | 0090-elements-2.js |
| argNames | 4918 | 1 | — | 0090-elements-2.js |
| kindText | 4919 | 7 | — | 0090-elements-2.js |
| localMessage | 4928 | 16 | — | 0090-elements-2.js |
| sayable | 4952 | 1 | — | 0090-elements-2.js |
| POLE | 4953 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4954 | 1 | — | 0090-elements-2.js |
| typedCall | 4956 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4960 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4971 | 1 | — | 0100-giac-1.js |
| casKind | 4975 | 4 | — | 0100-giac-1.js |
| lateReply | 4979 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4981 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4994 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4995 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5005 | 7 | — | 0100-giac-1.js |
| casHint | 5013 | 13 | — | 0100-giac-1.js |
| casLoad | 5029 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5033 | 9 | — | 0100-giac-1.js |
| casFailText | 5044 | 1 | — | 0100-giac-1.js |
| casPlain | 5051 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5052 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5057 | 6 | — | 0100-giac-1.js |
| casChecks | 5066 | 1 | — | 0100-giac-1.js |
| casSame | 5067 | 1 | — | 0100-giac-1.js |
| casClose | 5067 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5068 | 1 | — | 0100-giac-1.js |
| casCheck | 5068 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5075 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5105 | 21 | — | 0100-giac-1.js |
| casAngled | 5131 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5137 | 16 | — | 0100-giac-1.js |
| casSigned | 5156 | 9 | — | 0100-giac-1.js |
| casTry | 5166 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5314 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5337 | 65 | — | 0100-giac-1.js |
| whyNone | 5403 | 6 | — | 0100-giac-1.js |
| topArgs | 5410 | 10 | — | 0100-giac-1.js |
| orderNote | 5422 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5425 | 1 | — | 0100-giac-1.js |
| engineForm | 5426 | 1 | — | 0100-giac-1.js |
| exactAgain | 5437 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5448 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5486 | 15 | — | 0100-giac-1.js |
| quantityName | 5501 | 1 | — | 0100-giac-1.js |
| dimText | 5503 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5515 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5525 | 11 | — | 0100-giac-1.js |
| targetOf | 5537 | 19 | — | 0100-giac-1.js |
| dimSum | 5557 | 1 | — | 0100-giac-1.js |
| powersOf | 5558 | 1 | — | 0100-giac-1.js |
| sourceOf | 5560 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5579 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5580 | 1 | — | 0100-giac-1.js |
| otherKind | 5581 | 1 | — | 0100-giac-1.js |
| nearKind | 5584 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5642 | 25 | — | 0100-giac-1.js |
| showPreview | 5675 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5687 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5688 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5689 | 39 | — | 0100-giac-1.js |
| inchHint | 5731 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5745 | 1 | — | 0100-giac-1.js |
| symbolNote | 5748 | 21 | — | 0100-giac-1.js |
| inNote | 5770 | 4 | — | 0100-giac-1.js |
| inchNote | 5774 | 10 | — | 0100-giac-1.js |
| cutMessage | 5785 | 6 | — | 0100-giac-1.js |
| STARTING | 5792 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5807 | 1 | — | 0100-giac-1.js |
| fieldStep | 5808 | 1 | — | 0100-giac-1.js |
| later | 5809 | 1 | — | 0100-giac-1.js |
| waits | 5810 | 1 | — | 0100-giac-1.js |
| commit | 5831 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5850 | 5 | — | 0100-giac-1.js |
| unanswered | 5857 | 7 | — | 0100-giac-1.js |
| exactCame | 5867 | 3 | — | 0100-giac-1.js |
| commitWork | 5870 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6155 | 1 | — | 0100-giac-1.js |
| keptStale | 6156 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6160 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6164 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6175 | 11 | — | 0100-giac-1.js |
| keepLine | 6186 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6227 | 20 | — | 0100-giac-1.js |
| releaseKept | 6249 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6281 | 1 | — | 0100-giac-1.js |
| keptCut | 6288 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6339 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6364 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6397 | 16 | — | 0100-giac-1.js |
| definitionKept | 6415 | 23 | — | 0100-giac-1.js |
| definitionMade | 6438 | 11 | — | 0100-giac-1.js |
| setInput | 6449 | 12 | — | 0100-giac-1.js |
| hasAns | 6467 | 1 | — | 0110-giac-2.js |
| ansResolved | 6468 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6489 | 7 | — | 0110-giac-2.js |
| announce | 6521 | 7 | — | 0110-giac-2.js |
| formBoxes | 6554 | 1 | — | 0110-giac-2.js |
| cfRow | 6556 | 1 | — | 0110-giac-2.js |
| cfCol | 6557 | 1 | — | 0110-giac-2.js |
| cfOp | 6558 | 1 | — | 0110-giac-2.js |
| cfBig | 6559 | 1 | — | 0110-giac-2.js |
| cfT | 6560 | 1 | — | 0110-giac-2.js |
| cfLbl | 6561 | 1 | — | 0110-giac-2.js |
| textWidth | 6661 | 1 | — | 0110-giac-2.js |
| cfTeX | 6663 | 1 | — | 0110-giac-2.js |
| renderTeX | 6664 | 4 | — | 0110-giac-2.js |
| scanBox | 6672 | 11 | — | 0110-giac-2.js |
| boxText | 6684 | 5 | — | 0110-giac-2.js |
| asUnknown | 6692 | 5 | — | 0110-giac-2.js |
| formUnknown | 6700 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6702 | 9 | — | 0110-giac-2.js |
| formVar | 6712 | 5 | — | 0110-giac-2.js |
| formValue | 6717 | 10 | — | 0110-giac-2.js |
| eqNames | 6728 | 4 | — | 0110-giac-2.js |
| countEq | 6732 | 1 | — | 0110-giac-2.js |
| formProblems | 6734 | 36 | — | 0110-giac-2.js |
| formMissing | 6771 | 9 | — | 0110-giac-2.js |
| openForm | 6781 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6904 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6966 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6990 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7040 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7044 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7079 | 7 | — | 0110-giac-2.js |
| showCellPos | 7086 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7091 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7120 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7130 | 1 | — | 0110-giac-2.js |
| buildEquations | 7131 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7165 | 2 | — | 0110-giac-2.js |
| removeEquation | 7167 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7178 | 6 | — | 0110-giac-2.js |
| eqSide | 7185 | 5 | — | 0110-giac-2.js |
| solveExpr | 7190 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7204 | 4 | — | 0110-giac-2.js |
| closeForm | 7208 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7220 | 4 | — | 0110-giac-2.js |
| focusBox | 7227 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7236 | 11 | — | 0110-giac-2.js |
| formEnter | 7250 | 17 | — | 0110-giac-2.js |
| formChanged | 7267 | 68 | — | 0110-giac-2.js |
| revealResult | 7339 | 14 | — | 0110-giac-2.js |
| formInsert | 7354 | 17 | — | 0110-giac-2.js |
| formCalculate | 7371 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7404 | 8 | — | 0110-giac-2.js |
| formRestore | 7412 | 8 | — | 0110-giac-2.js |
| formRemember | 7421 | 19 | — | 0110-giac-2.js |
| keepDraft | 7443 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7448 | 5 | — | 0110-giac-2.js |
| formStep | 7454 | 14 | — | 0110-giac-2.js |
| formClear | 7468 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7479 | 23 | — | 0110-giac-2.js |
| matrixCells | 7503 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7513 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7526 | 8 | — | 0110-giac-2.js |
| tableIn | 7543 | 18 | — | 0110-giac-2.js |
| splitRow | 7561 | 1 | — | 0110-giac-2.js |
| pasteValue | 7577 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7585 | 10 | — | 0110-giac-2.js |
| pastedValues | 7596 | 7 | — | 0110-giac-2.js |
| pastedCells | 7604 | 8 | — | 0110-giac-2.js |
| pasteText | 7614 | 6 | — | 0110-giac-2.js |
| clipApi | 7623 | 1 | — | 0110-giac-2.js |
| clipShow | 7626 | 4 | — | 0110-giac-2.js |
| clipLook | 7630 | 8 | — | 0110-giac-2.js |
| clipPaste | 7638 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7651 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7720 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7729 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7758 | 27 | — | 0110-giac-2.js |
| parseBlock | 7786 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7800 | 21 | — | 0110-giac-2.js |
| formPaste | 7821 | 28 | — | 0110-giac-2.js |
| splitTop | 7851 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7862 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7905 | 9 | — | 0110-giac-2.js |
| hasX | 7920 | 1 | — | 0110-giac-2.js |
| r6 | 7921 | 1 | — | 0110-giac-2.js |
| eqVars | 7922 | 4 | — | 0110-giac-2.js |
| formGraphable | 7926 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7946 | 12 | — | 0110-giac-2.js |
| around | 7958 | 1 | — | 0110-giac-2.js |
| pairText | 7960 | 1 | — | 0110-giac-2.js |
| formGraph | 7961 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8045 | 11 | — | 0120-giac-3.js |
| plotSystem | 8057 | 15 | — | 0120-giac-3.js |
| matrixRows | 8083 | 15 | — | 0120-giac-3.js |
| graphRoute | 8098 | 39 | — | 0120-giac-3.js |
| graphOf | 8137 | 23 | — | 0120-giac-3.js |
| graphLabel | 8161 | 2 | — | 0120-giac-3.js |
| plottable | 8168 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8177 | 1 | — | 0120-giac-3.js |
| beforeClose | 8179 | 4 | — | 0120-giac-3.js |
| selectBox | 8185 | 17 | — | 0120-giac-3.js |
| firstPart | 8204 | 1 | — | 0120-giac-3.js |
| referenceParts | 8218 | 1 | — | 0120-giac-3.js |
| referenceText | 8219 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8220 | 1 | — | 0120-giac-3.js |
| lineRefs | 8222 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8223 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8250 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8272 | 1 | — | 0120-giac-3.js |
| asValue | 8275 | 1 | — | 0120-giac-3.js |
| refsPut | 8277 | 23 | — | 0120-giac-3.js |
| putAns | 8306 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8317 | 1 | — | 0120-giac-3.js |
| isOwnName | 8328 | 1 | — | 0120-giac-3.js |
| ansApart | 8329 | 1 | — | 0120-giac-3.js |
| ansFixed | 8330 | 12 | — | 0120-giac-3.js |
| ansNot | 8342 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8356 | 1 | — | 0120-giac-3.js |
| hasConstant | 8389 | 4 | — | 0120-giac-3.js |
| rowValue | 8394 | 9 | — | 0120-giac-3.js |
| wrapValue | 8408 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8411 | 7 | — | 0120-giac-3.js |
| roundHowText | 8419 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8425 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8431 | 1 | — | 0120-giac-3.js |
| sureZeros | 8436 | 6 | — | 0120-giac-3.js |
| endsOf | 8443 | 4 | — | 0120-giac-3.js |
| farFrom | 8448 | 8 | — | 0120-giac-3.js |
| halfUlp | 8457 | 1 | — | 0120-giac-3.js |
| keptValue | 8465 | 11 | — | 0120-giac-3.js |
| applyUnc | 8478 | 1 | — | 0120-giac-3.js |
| settlePM | 8483 | 1 | — | 0120-giac-3.js |
| settleUnc | 8488 | 24 | — | 0120-giac-3.js |
| pmRight | 8529 | 1 | — | 0120-giac-3.js |
| lossKind | 8530 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8545 | 1 | — | 0120-giac-3.js |
| lossFound | 8549 | 18 | — | 0120-giac-3.js |
| settleLoss | 8569 | 35 | — | 0120-giac-3.js |
| lossPreview | 8606 | 6 | — | 0120-giac-3.js |
| decParts | 8614 | 1 | — | 0120-giac-3.js |
| sigDigits | 8616 | 1 | — | 0120-giac-3.js |
| roundSig | 8618 | 1 | — | 0120-giac-3.js |
| decAgree | 8620 | 1 | — | 0120-giac-3.js |
| curPrecision | 8622 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8626 | 1 | — | 0120-giac-3.js |
| ansBack | 8642 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8660 | 1 | — | 0120-giac-3.js |
| bigGet | 8666 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8669 | 1 | — | 0120-giac-3.js |
| bigTried | 8670 | 1 | — | 0120-giac-3.js |
| hpGet | 8671 | 1 | — | 0120-giac-3.js |
| selUnc | 8675 | 5 | — | 0120-giac-3.js |
| lineUsable | 8681 | 1 | — | 0120-giac-3.js |
| refApprox | 8683 | 7 | — | 0120-giac-3.js |
| refineRefs | 8694 | 36 | — | 0120-giac-3.js |
| askExact | 8740 | 8 | — | 0120-giac-3.js |
| askValue | 8748 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8764 | 23 | — | 0120-giac-3.js |
| knowSure | 8789 | 26 | — | 0120-giac-3.js |
| sureRefs | 8816 | 6 | — | 0120-giac-3.js |
| lineAgain | 8827 | 1 | — | 0120-giac-3.js |
| ungrouped | 8828 | 1 | — | 0120-giac-3.js |
| bigExact | 8829 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8870 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8882 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8888 | 4 | — | 0120-giac-3.js |
| insertResult | 8893 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8932 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8941 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8943 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8949 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8950 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8958 | 1 | — | 0120-giac-3.js |
| renderHistory | 8966 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9005 | 6 | — | 0120-giac-3.js |
| drawOlder | 9011 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9029 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9033 | 12 | — | 0120-giac-3.js |
| historyItem | 9046 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9109 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9135 | 16 | — | 0120-giac-3.js |
| oneItems | 9158 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9159 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9160 | 11 | — | 0120-giac-3.js |
| oneLines | 9171 | 14 | — | 0120-giac-3.js |
| edgeFade | 9187 | 6 | — | 0120-giac-3.js |
| fadeSel | 9197 | 1 | — | 0120-giac-3.js |
| fadesIn | 9198 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9211 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9224 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9255 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9307 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9308 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9316 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9351 | 1 | — | 0120-giac-3.js |
| historyMenu | 9352 | 93 | — | 0120-giac-3.js |
| functionOfX | 9447 | 8 | — | 0120-giac-3.js |
| outerParens | 9456 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9471 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9530 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9540 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9550 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9563 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9568 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9581 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9583 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9596 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9599 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9620 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9626 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9627 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9634 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9664 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9665 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9669 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9687 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9805 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9853 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10044 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10106 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10141 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10162 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11276 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11290 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11293 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11299 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11300 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11317 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11321 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11322 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11334 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11344 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11406 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11446 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11579 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11621 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11628 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11629 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11641 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11642 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11643 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11644 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11650 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11676 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11690 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11697 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11713 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11782 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11824 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11833 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11842 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11851 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11861 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11877 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11885 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11891 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11907 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11912 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11924 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11925 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11927 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11930 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11936 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11949 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11950 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11952 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11959 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11980 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11991 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12002 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12023 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12033 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12043 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12050 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12058 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12059 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12108 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12112 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12122 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12171 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12189 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12190 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12191 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12192 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12195 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12200 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12207 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12210 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12223 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12225 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12236 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12244 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12272 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12274 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12288 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12304 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12338 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12352 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12359 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12360 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12372 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12377 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12539 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12549 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12567 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12576 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12597 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12603 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12624 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12630 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12640 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12655 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12687 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12692 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12731 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12761 | 4 | — | 0150-a-line-of-the.js |
| layers | 12765 | 17 | — | 0150-a-line-of-the.js |
| panel | 12784 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12829 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12904 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12912 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12929 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12980 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13010 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13037 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13042 | 14 | — | 0160-examples.js |
| runStarter | 13056 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13066 | 1 | — | 0160-examples.js |
| useExample | 13208 | 4 | — | 0160-examples.js |
| openExamples | 13212 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13248 | 8 | — | 0170-catalogs.js |
| readCatalog | 13263 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13329 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13337 | 7 | — | 0170-catalogs.js |
| catName | 13385 | 1 | — | 0170-catalogs.js |
| openCatalog | 13555 | 67 | — | 0170-catalogs.js |
| localName | 13627 | 8 | — | 0170-catalogs.js |
| catalogRow | 13635 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13675 | 6 | — | 0170-catalogs.js |
| argSep | 13683 | 1 | — | 0170-catalogs.js |
| syntaxText | 13684 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13695 | 4 | — | 0170-catalogs.js |
| useItem | 13699 | 5 | — | 0170-catalogs.js |
| unitText | 13742 | 5 | — | 0170-catalogs.js |
| loadSugData | 13747 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13754 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13782 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13798 | 15 | — | 0170-catalogs.js |
| unitsIn | 13815 | 14 | — | 0170-catalogs.js |
| unitNote | 13829 | 1 | — | 0170-catalogs.js |
| conversionChips | 13869 | 13 | — | 0170-catalogs.js |
| nameChips | 13884 | 40 | — | 0170-catalogs.js |
| unitCategory | 13925 | 4 | — | 0170-catalogs.js |
| showSuggest | 13929 | 11 | — | 0170-catalogs.js |
| applySuggest | 13941 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13968 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14010 | 62 | — | 0170-catalogs.js |
| argContext | 14078 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14096 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14133 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14165 | 1 | — | 0180-plot.js |
| topParts | 14167 | 12 | — | 0180-plot.js |
| topEquals | 14180 | 9 | — | 0180-plot.js |
| polarText | 14190 | 1 | — | 0180-plot.js |
| lineItems | 14192 | 28 | — | 0180-plot.js |
| equal2dKey | 14224 | 1 | — | 0180-plot.js |
| equal2dFor | 14225 | 9 | — | 0180-plot.js |
| plotItems | 14234 | 7 | — | 0180-plot.js |
| itemDefines | 14244 | 1 | — | 0180-plot.js |
| boxKind | 14259 | 1 | — | 0180-plot.js |
| tRange | 14261 | 1 | — | 0180-plot.js |
| sampleCurve | 14263 | 28 | — | 0180-plot.js |
| marchCells | 14293 | 48 | — | 0180-plot.js |
| gridAxis | 14341 | 1 | — | 0180-plot.js |
| computeImplicit | 14343 | 50 | — | 0180-plot.js |
| implicitWindow | 14394 | 8 | — | 0180-plot.js |
| shownExpr | 14405 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14417 | 1 | — | 0190-sliders.js |
| fkLetters | 14420 | 4 | — | 0190-sliders.js |
| sliderLetters | 14424 | 10 | — | 0190-sliders.js |
| withSliders | 14435 | 4 | — | 0190-sliders.js |
| sliderOf | 14442 | 9 | — | 0190-sliders.js |
| sliderSet | 14451 | 5 | — | 0190-sliders.js |
| sliderValues | 14456 | 5 | — | 0190-sliders.js |
| sliderShown | 14461 | 1 | — | 0190-sliders.js |
| sliderBox | 14464 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14592 | 22 | — | 0190-sliders.js |
| sliderGif | 14616 | 39 | — | 0190-sliders.js |
| frameWithBand | 14656 | 12 | — | 0190-sliders.js |
| closedCurve | 14670 | 6 | — | 0190-sliders.js |
| selfCrossings | 14682 | 35 | — | 0190-sliders.js |
| crossesItself | 14717 | 40 | — | 0190-sliders.js |
| polarCover | 14766 | 42 | — | 0190-sliders.js |
| overlapShare | 14808 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14848 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14879 | 1 | — | 0190-sliders.js |
| curveValue | 14880 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14901 | 23 | — | 0190-sliders.js |
| computeCurves | 14924 | 12 | — | 0190-sliders.js |
| curvesBox | 14937 | 8 | — | 0190-sliders.js |
| drawCurves | 14945 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14965 | 10 | — | 0190-sliders.js |
| openPlot | 14975 | 213 | — | 0190-sliders.js |
| openPlotWith | 15196 | 30 | — | 0190-sliders.js |
| askEngine | 15231 | 4 | — | 0190-sliders.js |
| askNumber | 15240 | 4 | — | 0190-sliders.js |
| askText | 15246 | 1 | — | 0190-sliders.js |
| withoutC | 15250 | 8 | — | 0190-sliders.js |
| applyPending | 15259 | 45 | — | 0190-sliders.js |
| compute | 15304 | 98 | — | 0190-sliders.js |
| autoView | 15402 | 50 | — | 0190-sliders.js |
| ctlRoom | 15453 | 4 | — | 0190-sliders.js |
| withoutRoom | 15458 | 5 | — | 0190-sliders.js |
| gifRoom | 15464 | 5 | — | 0190-sliders.js |
| niceStep | 15469 | 6 | — | 0190-sliders.js |
| fmt | 15476 | 7 | — | 0190-sliders.js |
| gridValues | 15485 | 8 | — | 0190-sliders.js |
| viewOk | 15494 | 4 | — | 0190-sliders.js |
| draw | 15498 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15609 | 27 | — | 0190-sliders.js |
| shortValue | 15638 | 10 | — | 0190-sliders.js |
| zoom | 15648 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15679 | 134 | — | 0190-sliders.js |
| showPoint | 15813 | 22 | — | 0190-sliders.js |
| setItems | 15836 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15868 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15916 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15917 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15922 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15938 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15942 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15943 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15958 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15987 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16001 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16026 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16088 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16093 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16094 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16096 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16100 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16112 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16126 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16132 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16141 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16167 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16185 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16209 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16221 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16230 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16233 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16235 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16243 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16263 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16286 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16294 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16296 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16310 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16336 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16338 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16344 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16366 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16368 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16388 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16411 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16417 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16424 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16446 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16477 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16483 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16493 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16525 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16545 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16547 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16557 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16575 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16583 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16590 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16607 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16619 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16632 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16634 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16639 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16645 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16646 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16648 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16649 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16656 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16666 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16674 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16726 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16747 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16752 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16760 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16775 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16807 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16876 | 65 | — | 0230-area.js |
| syncAreaBox | 16942 | 8 | — | 0230-area.js |
| setAreaOpen | 16952 | 11 | — | 0230-area.js |
| revToggled | 16965 | 11 | — | 0230-area.js |
| revFailed | 16984 | 6 | — | 0230-area.js |
| revLit | 16990 | 1 | — | 0230-area.js |
| revTo3d | 16991 | 25 | — | 0230-area.js |
| revHint | 17018 | 13 | — | 0230-area.js |
| revReady | 17033 | 7 | — | 0230-area.js |
| buildShapes | 17044 | 27 | — | 0230-area.js |
| buildShapes2d | 17071 | 1 | — | 0230-area.js |
| drawShape2d | 17074 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17086 | 23 | — | 0230-area.js |
| areaG | 17109 | 1 | — | 0230-area.js |
| areaTyped | 17113 | 1 | — | 0230-area.js |
| areaPairChanged | 17114 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17186 | 16 | — | 0230-area.js |
| findCrossings | 17206 | 44 | — | 0230-area.js |
| crossingsOver | 17253 | 12 | — | 0230-area.js |
| short | 17266 | 1 | — | 0230-area.js |
| splitRoots | 17268 | 8 | — | 0230-area.js |
| computeArea | 17279 | 12 | — | 0230-area.js |
| areaNotDrawn | 17292 | 10 | — | 0230-area.js |
| areaKey | 17303 | 4 | — | 0230-area.js |
| showAreaMode | 17307 | 7 | — | 0230-area.js |
| setAreaMode | 17314 | 11 | — | 0230-area.js |
| revealArea | 17326 | 9 | — | 0230-area.js |
| computeAreaOnly | 17336 | 95 | — | 0230-area.js |
| seriesY | 17433 | 11 | — | 0230-area.js |
| drawArea | 17444 | 88 | — | 0230-area.js |
| fmtK | 17533 | 5 | — | 0230-area.js |
| revState | 17539 | 4 | — | 0230-area.js |
| revUndoable | 17543 | 12 | — | 0230-area.js |
| revRestore | 17555 | 7 | — | 0230-area.js |
| revOpen | 17563 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17582 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17583 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17585 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17590 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17602 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17605 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17618 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17633 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17682 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17689 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17696 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17707 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17730 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17751 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17765 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17775 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17779 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17834 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17836 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17982 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18009 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18100 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18246 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18278 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18291 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18307 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18308 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18310 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18322 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18335 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18342 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18346 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18357 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18563 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18580 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18746 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18764 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18767 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18791 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18811 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18818 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18843 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18856 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18922 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19035 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19070 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19083 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19113 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19135 | 1 | — | 0260-volume.js |
| shapeTo3d | 19137 | 7 | — | 0260-volume.js |
| buildVolume3d | 19144 | 146 | — | 0260-volume.js |
| volumeAuto | 19292 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19304 | 7 | — | 0260-volume.js |
| drawSphere | 19313 | 26 | — | 0260-volume.js |
| clearVolume | 19340 | 8 | — | 0260-volume.js |
| setVolumeShade | 19350 | 15 | — | 0260-volume.js |
| solidNow | 19373 | 7 | — | 0260-volume.js |
| showSolidValues | 19380 | 17 | — | 0260-volume.js |
| solidRefresh | 19398 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19403 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19410 | 30 | — | 0260-volume.js |
| volumeSetup | 19441 | 10 | — | 0260-volume.js |
| realRegion | 19461 | 10 | — | 0260-volume.js |
| findRealRegion | 19471 | 58 | — | 0260-volume.js |
| signChanges | 19530 | 9 | — | 0260-volume.js |
| polar | 19539 | 1 | — | 0260-volume.js |
| regionExpr | 19542 | 6 | — | 0260-volume.js |
| regionNumeric | 19550 | 10 | — | 0260-volume.js |
| regionDigits | 19561 | 1 | — | 0260-volume.js |
| regionExact | 19567 | 1 | — | 0260-volume.js |
| regionIntegral | 19570 | 8 | — | 0260-volume.js |
| aboutValue | 19579 | 1 | — | 0260-volume.js |
| computeVolume | 19582 | 32 | — | 0260-volume.js |
| encOffer | 19617 | 9 | — | 0260-volume.js |
| computeSurface | 19628 | 71 | — | 0260-volume.js |
| encD | 19722 | 1 | — | 0260-volume.js |
| encGrid | 19724 | 5 | — | 0260-volume.js |
| encParts | 19730 | 22 | — | 0260-volume.js |
| encEdge | 19754 | 14 | — | 0260-volume.js |
| nearSimples | 19769 | 12 | — | 0260-volume.js |
| nearSimple | 19781 | 1 | — | 0260-volume.js |
| shiftSq | 19783 | 1 | — | 0260-volume.js |
| encValues | 19785 | 1 | — | 0260-volume.js |
| encRound | 19787 | 39 | — | 0260-volume.js |
| encRect | 19828 | 33 | — | 0260-volume.js |
| encSum | 19863 | 28 | — | 0260-volume.js |
| encNumeric | 19893 | 6 | — | 0260-volume.js |
| encText | 19900 | 12 | — | 0260-volume.js |
| encExpr | 19914 | 13 | — | 0260-volume.js |
| encIntegral | 19929 | 20 | — | 0260-volume.js |
| encRegion | 19952 | 34 | — | 0260-volume.js |
| computeEnclosed | 19987 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20077 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20078 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20091 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20103 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20124 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20126 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20226 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20299 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20316 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20316 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20318 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20326 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20341 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20349 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20355 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20390 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20400 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20412 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20496 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20502 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20511 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20590 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20592 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20601 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20626 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20657 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20723 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20743 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20756 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20767 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20768 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20774 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20832 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20833 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20833 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20834 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20835 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20836 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20837 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20874 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20888 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20889 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20895 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20919 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20928 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20963 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20970 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20973 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20980 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20998 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21005 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21033 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21039 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21040 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21230 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21243 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21293 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21301 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21317 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21351 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21369 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21370 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21377 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21383 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21395 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21400 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21415 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21434 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21455 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21505 | 10 | — | 0290-3d-plot-1.js |
| labText | 21516 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21519 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21520 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21531 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21546 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21551 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21570 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21585 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21614 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21616 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21618 | 1 | — | 0290-3d-plot-1.js |
| digits | 21620 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21630 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21634 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21641 | 29 | — | 0290-3d-plot-1.js |
| digText | 21671 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21680 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21682 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21684 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21688 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21700 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21780 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21789 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21805 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21812 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21985 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22012 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22041 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22062 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22074 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22087 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22100 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22158 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22161 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22190 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22268 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22299 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22340 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22385 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22392 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22398 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22407 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22412 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22418 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22419 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22420 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22424 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22425 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22426 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22434 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22486 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22510 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22567 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22597 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22630 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22654 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22661 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22720 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22727 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22938 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22957 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23000 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23003 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23004 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23006 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23010 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23016 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23131 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23180 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23200 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23335 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23348 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23405 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23526 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23691 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23734 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23935 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23956 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23958 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23969 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23988 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24019 | 1 | — | 0310-3d-plot-3.js |
| pp | 24021 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24024 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24031 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24041 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24048 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24086 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24126 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24134 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24141 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24171 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24173 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24180 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24197 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24211 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24286 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24401 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24471 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24500 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24553 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24578 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24637 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24649 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24901 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24905 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25692 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25705 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25726 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25757 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25977 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25978 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25980 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25989 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25990 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25992 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25995 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25996 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26002 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26013 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26014 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26027 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26060 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26074 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26094 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26117 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26141 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26161 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26178 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26183 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26189 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26203 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26204 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26221 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26247 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26261 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26285 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26298 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26325 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26869 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26875 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26879 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26880 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26881 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26887 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26906 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26964 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26968 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26974 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26982 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26995 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27200 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27257 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27260 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27263 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27264 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27265 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27291 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27298 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27310 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27319 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27339 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27362 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27368 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27372 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27391 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27429 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27473 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27507 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27509 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27510 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27516 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27518 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27530 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27543 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27555 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27566 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27585 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27598 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27620 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27627 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27639 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27644 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27689 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27717 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27732 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27780 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28028 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28053 | 14 | — | 0380-user-definitions.js |
| noteNames | 28068 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28087 | 8 | — | 0380-user-definitions.js |
| noArgument | 28096 | 1 | — | 0380-user-definitions.js |
| savedForm | 28098 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28103 | 30 | — | 0380-user-definitions.js |
| renameDef | 28137 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28148 | 5 | — | 0380-user-definitions.js |
| defsNow | 28186 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28192 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28208 | 1 | — | 0380-user-definitions.js |
| openDefs | 28209 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28364 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28372 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28391 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28419 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28429 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28430 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28439 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28450 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28460 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28504 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28525 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28537 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28550 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28563 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28564 | 28 | — | 0400-history-search-selection.js |
| selKey | 28597 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28598 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28622 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28647 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28655 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28684 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28691 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28705 | 15 | — | 0400-history-search-selection.js |
| selMore | 28720 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28793 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28798 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28810 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28811 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28827 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28836 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28866 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28880 | 7 | — | 0410-memory-keys.js |
| showMemory | 28887 | 12 | — | 0410-memory-keys.js |
| memOp | 28905 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28925 | 1 | — | 0410-memory-keys.js |
| memRecall | 28934 | 3 | — | 0410-memory-keys.js |
| memAdd | 28939 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 29010 | 11 | — | 0420-what-is-new.js |
| NEWS_231 | 29021 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 29035 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29052 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29057 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29074 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29084 | 5 | — | 0420-what-is-new.js |
| CARDS | 29091 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29100 | 5 | — | 0420-what-is-new.js |
| closeNews | 29107 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29108 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29152 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29175 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29176 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29179 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29190 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29192 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29220 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29226 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29234 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29239 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29248 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29298 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29300 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29316 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29326 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29336 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29344 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29346 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29367 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29389 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29407 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29416 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29433 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29436 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29442 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29451 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29461 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29472 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29497 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29501 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29508 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29529 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29530 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29544 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29550 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29556 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29571 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29675 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29682 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29710 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29716 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29725 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29732 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29739 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29745 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29750 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29755 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29756 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29757 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29766 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29771 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29782 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29789 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29813 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29816 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29833 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29864 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29874 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29879 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29882 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29885 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29889 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29900 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29919 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30141 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30158 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30160 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30168 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30172 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30179 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30188 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30195 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30202 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30225 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30226 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30230 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30242 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30256 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30318 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30351 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30438 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30451 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30488 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30490 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30492 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30495 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30502 | 1 | — | 0440-everyday-calculations.js |
| grown | 30505 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30507 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30586 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30588 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30627 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30634 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30636 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30637 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30639 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30639 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30641 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30643 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30646 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30650 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30650 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30652 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30653 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30654 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30656 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30658 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30671 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30675 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30676 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30680 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30739 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30749 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30759 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30857 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30931 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30980 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31057 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31101 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31111 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31171 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31178 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31180 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31200 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31201 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31202 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31204 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31207 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31208 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31254 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31269 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31273 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31279 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31285 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31332 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31348 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31350 | 5 | — | 0460-statistics-1.js |
| statNum | 31356 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31371 | 5 | — | 0460-statistics-1.js |
| statVal | 31380 | 4 | — | 0460-statistics-1.js |
| statPlain | 31392 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31403 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31415 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31427 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31440 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31447 | 4 | — | 0460-statistics-1.js |
| statMedian | 31457 | 1 | — | 0460-statistics-1.js |
| statSum | 31461 | 5 | — | 0460-statistics-1.js |
| statOne | 31467 | 17 | — | 0460-statistics-1.js |
| allSame | 31487 | 1 | — | 0460-statistics-1.js |
| statLine | 31490 | 17 | — | 0460-statistics-1.js |
| statR2 | 31509 | 10 | — | 0460-statistics-1.js |
| statModels | 31520 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31637 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31651 | 1 | — | 0460-statistics-1.js |
| notePut | 31652 | 1 | — | 0460-statistics-1.js |
| noteSum | 31653 | 1 | — | 0460-statistics-1.js |
| cellPut | 31656 | 1 | — | 0460-statistics-1.js |
| cellSum | 31657 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31658 | 21 | — | 0460-statistics-1.js |
| slipKey | 31707 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31709 | 155 | — | 0460-statistics-1.js |
| importDecode | 31881 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31899 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31920 | 7 | — | 0460-statistics-1.js |
| importParse | 31928 | 33 | — | 0460-statistics-1.js |
| importFailText | 31961 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31975 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31990 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32066 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32090 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32096 | 2 | — | 0460-statistics-1.js |
| noteWord | 32100 | 1 | — | 0460-statistics-1.js |
| noteUses | 32102 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32116 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32806 | 9 | — | 0470-statistics-2.js |
| DISTS | 32816 | 7 | — | 0470-statistics-2.js |
| distCheck | 32825 | 7 | — | 0470-statistics-2.js |
| distPdf | 32833 | 14 | — | 0470-statistics-2.js |
| distMoments | 32868 | 7 | — | 0470-statistics-2.js |
| distRange | 32875 | 8 | — | 0470-statistics-2.js |
| distExpr | 32889 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32904 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32924 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32967 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32995 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33011 | 8 | — | 0470-statistics-2.js |
| tickNum | 33019 | 1 | — | 0470-statistics-2.js |
| binStep | 33023 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33034 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33036 | 1 | — | 0470-statistics-2.js |
| statsNow | 33042 | 1 | — | 0470-statistics-2.js |
| statsWith | 33049 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33061 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33084 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33098 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33852 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33858 | 5 | — | 0470-statistics-2.js |
| unitKind | 33876 | 1 | — | 0470-statistics-2.js |
| convUnits | 33879 | 1 | — | 0470-statistics-2.js |
| unitShort | 33881 | 1 | — | 0470-statistics-2.js |
| unitName | 33883 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33885 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33886 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33888 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33890 | 4 | — | 0470-statistics-2.js |
| plainText | 33900 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33902 | 6 | — | 0470-statistics-2.js |
| currencySign | 33909 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33916 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33922 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33924 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33927 | 1 | — | 0470-statistics-2.js |
| unitParts | 33929 | 13 | — | 0470-statistics-2.js |
| unitWords | 33943 | 1 | — | 0470-statistics-2.js |
| unitFind | 33945 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33967 | 33 | — | 0470-statistics-2.js |
| openConverter | 34002 | 5 | — | 0470-statistics-2.js |
| convertPane | 34014 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34021 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34483 | 6 | — | 0480-tools-1.js |
| toolTexts | 34494 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34507 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34516 | 4 | — | 0480-tools-1.js |
| toolMoment | 34525 | 1 | — | 0480-tools-1.js |
| toolCopy | 34526 | 1 | — | 0480-tools-1.js |
| toolKeep | 34527 | 1 | — | 0480-tools-1.js |
| toolMemo | 34529 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34530 | 1 | — | 0480-tools-1.js |
| itApi | 34531 | 8 | — | 0480-tools-1.js |
| loadCAD | 34540 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34546 | 4 | — | 0480-tools-1.js |
| cadApi | 34550 | 12 | — | 0480-tools-1.js |
| openCAD | 34562 | 4 | — | 0480-tools-1.js |
| pickCad | 34568 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34593 | 8 | — | 0480-tools-1.js |
| cadArrived | 34601 | 26 | — | 0480-tools-1.js |
| loadAR | 34628 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34631 | 4 | — | 0480-tools-1.js |
| arApi | 34637 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34644 | 3 | — | 0480-tools-1.js |
| loadTech | 34650 | 4 | — | 0480-tools-1.js |
| jsonOf | 34654 | 1 | — | 0480-tools-1.js |
| techApi | 34655 | 23 | — | 0480-tools-1.js |
| openTech | 34678 | 3 | — | 0480-tools-1.js |
| openToolLine | 34682 | 1 | — | 0480-tools-1.js |
| itKindOf | 34687 | 17 | — | 0480-tools-1.js |
| itWork | 34704 | 4 | — | 0480-tools-1.js |
| itPreview | 34709 | 8 | — | 0480-tools-1.js |
| itCommit | 34718 | 13 | — | 0480-tools-1.js |
| updateItBand | 34734 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34750 | 3 | — | 0480-tools-1.js |
| useTool | 34753 | 11 | — | 0480-tools-1.js |
| toolRow | 34764 | 5 | — | 0480-tools-1.js |
| openTools | 34770 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34838 | 2 | — | 0480-tools-1.js |
| PV | 34841 | 23 | — | 0480-tools-1.js |
| PHYS | 34866 | 146 | — | 0480-tools-1.js |
| typedSig | 35014 | 8 | — | 0480-tools-1.js |
| sigRound | 35026 | 17 | — | 0480-tools-1.js |
| unitShow | 35044 | 1 | — | 0480-tools-1.js |
| supNum | 35045 | 1 | — | 0480-tools-1.js |
| unitDim | 35048 | 8 | — | 0480-tools-1.js |
| closedExpr | 35059 | 1 | — | 0480-tools-1.js |
| physValue | 35060 | 16 | — | 0480-tools-1.js |
| physParse | 35077 | 6 | — | 0480-tools-1.js |
| physAsk | 35096 | 1 | — | 0480-tools-1.js |
| physGate | 35098 | 21 | — | 0480-tools-1.js |
| physSolve | 35119 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35171 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35368 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35369 | 1 | — | 0480-tools-1.js |
| prRng | 35372 | 5 | — | 0480-tools-1.js |
| prGcd | 35377 | 1 | — | 0480-tools-1.js |
| prQ | 35378 | 1 | — | 0480-tools-1.js |
| prQtext | 35379 | 1 | — | 0480-tools-1.js |
| prPoly | 35382 | 9 | — | 0480-tools-1.js |
| prMake | 35392 | 75 | — | 0480-tools-1.js |
| prSteps | 35468 | 1 | — | 0480-tools-1.js |
| prAsk | 35469 | 6 | — | 0480-tools-1.js |
| prAnswer | 35476 | 8 | — | 0480-tools-1.js |
| prParts | 35485 | 7 | — | 0480-tools-1.js |
| prJudge | 35493 | 23 | — | 0480-tools-1.js |
| prHint | 35517 | 11 | — | 0480-tools-1.js |
| prRedo | 35528 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35529 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35530 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35534 | 2 | — | 0480-tools-1.js |
| prIsIT | 35536 | 1 | — | 0480-tools-1.js |
| prSub | 35537 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35538 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35539 | 76 | — | 0480-tools-1.js |
| prAskIT | 35615 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35641 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35653 | 18 | — | 0480-tools-1.js |
| prHintIT | 35672 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35700 | 32 | — | 0480-tools-1.js |
| itGoName | 35848 | 6 | — | 0490-tools-2.js |
| itGo | 35854 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35859 | 23 | — | 0490-tools-2.js |
| openITIndex | 35882 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35896 | 13 | — | 0490-tools-2.js |
| prPrint | 35909 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35919 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36029 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36113 | 1 | — | 0490-tools-2.js |
| cardOf | 36122 | 1 | — | 0490-tools-2.js |
| levelName | 36123 | 1 | — | 0490-tools-2.js |
| openLearn | 36124 | 31 | — | 0490-tools-2.js |
| cardGraph | 36156 | 37 | — | 0490-tools-2.js |
| cardExample | 36197 | 18 | — | 0490-tools-2.js |
| cardSection | 36215 | 1 | — | 0490-tools-2.js |
| symLearned | 36232 | 1 | — | 0490-tools-2.js |
| symDictInto | 36233 | 25 | — | 0490-tools-2.js |
| symExample | 36262 | 7 | — | 0490-tools-2.js |
| symSlider | 36270 | 28 | — | 0490-tools-2.js |
| openSymCard | 36299 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36326 | 33 | — | 0490-tools-2.js |
| openCard | 36360 | 34 | — | 0490-tools-2.js |
| autoArgs | 36395 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36396 | 27 | — | 0490-tools-2.js |
| keyWhere | 36427 | 8 | — | 0490-tools-2.js |
| howShown | 36435 | 1 | — | 0490-tools-2.js |
| howGo | 36436 | 1 | — | 0490-tools-2.js |
| howRow | 36437 | 9 | — | 0490-tools-2.js |
| cardForLine | 36447 | 24 | — | 0490-tools-2.js |
| cardKeys | 36472 | 1 | — | 0490-tools-2.js |
| cardHow | 36477 | 7 | — | 0490-tools-2.js |
| lsE | 36485 | 1 | — | 0490-tools-2.js |
| lsS | 36486 | 1 | — | 0490-tools-2.js |
| ownText | 36488 | 1 | — | 0490-tools-2.js |
| lessonFill | 36499 | 10 | — | 0490-tools-2.js |
| prHow | 36511 | 1 | — | 0490-tools-2.js |
| unitSheet | 36514 | 10 | — | 0490-tools-2.js |
| newestLine | 36527 | 1 | — | 0490-tools-2.js |
| openToolId | 36528 | 1 | — | 0490-tools-2.js |
| open3dTry | 36536 | 7 | — | 0490-tools-2.js |
| needLine | 36543 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36544 | 36 | — | 0490-tools-2.js |
| openAppCard | 36580 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36599 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36604 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36612 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36624 | 8 | — | 0500-lists.js |
| openLists | 36632 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36656 | 2 | — | 0510-result-actions.js |
| copyActs | 36658 | 1 | — | 0510-result-actions.js |
| valueSheet | 36659 | 6 | — | 0510-result-actions.js |
| resultSheet | 36673 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36686 | 7 | — | 0510-result-actions.js |
| keepResult | 36701 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36711 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36887 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37095 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37137 | 1 | — | 0520-settings.js |
| updateChips | 37138 | 12 | — | 0520-settings.js |
| fitBar | 37158 | 6 | — | 0520-settings.js |
| fitEntry | 37183 | 28 | — | 0520-settings.js |
| fieldInSight | 37213 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37223 | 10 | — | 0520-settings.js |
| precisionOther | 37234 | 6 | — | 0520-settings.js |
| cycle | 37240 | 7 | — | 0520-settings.js |
| quickNow | 37251 | 1 | — | 0520-settings.js |
| quickSheet | 37252 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37274 | 6 | — | 0520-settings.js |
| saveSettings | 37285 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37303 | 5 | — | 0530-about.js |
| shareApp | 37309 | 6 | — | 0530-about.js |
| sendFeedback | 37317 | 9 | — | 0530-about.js |
| openAbout | 37326 | 53 | — | 0530-about.js |
| loadLicenses | 37380 | 10 | — | 0530-about.js |
| openLicenses | 37390 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37419 | 1 | — | 0540-pro.js |
| proPrompt | 37425 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37462 | 5 | — | 0540-pro.js |
| openTerms | 37470 | 1 | — | 0540-pro.js |
| cautionLine | 37476 | 4 | — | 0540-pro.js |
| joinSentences | 37481 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37486 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37498 | 1 | — | 0540-pro.js |
| PRO_LINE | 37500 | 24 | — | 0540-pro.js |
| PRO_INFO | 37525 | 32 | — | 0540-pro.js |
| proFeatures | 37561 | 7 | — | 0540-pro.js |
| proIco | 37591 | 6 | — | 0540-pro.js |
| freeFeatures | 37598 | 6 | — | 0540-pro.js |
| openPro | 37604 | 7 | — | 0540-pro.js |
| proStrip | 37615 | 18 | — | 0540-pro.js |
| fillPro | 37633 | 78 | — | 0540-pro.js |
| buyPro | 37711 | 4 | — | 0540-pro.js |
| restorePro | 37715 | 5 | — | 0540-pro.js |
| proChanged | 37721 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37737 | 30 | — | 0550-export.js |
| plainNumber | 37772 | 4 | — | 0550-export.js |
| clearHistImport | 37784 | 4 | histImport | 0550-export.js |
| importHistory | 37788 | 6 | histImport | 0550-export.js |
| csvContext | 37809 | 6 | — | 0550-export.js |
| readContext | 37815 | 13 | — | 0550-export.js |
| mapSnapshot | 37828 | 1 | — | 0550-export.js |
| fitFormOk | 37833 | 1 | — | 0550-export.js |
| histArith | 37834 | 1 | — | 0550-export.js |
| histValueOk | 37835 | 1 | — | 0550-export.js |
| saysExact | 37838 | 1 | — | 0550-export.js |
| keptValueOk | 37839 | 1 | — | 0550-export.js |
| histDec | 37847 | 1 | — | 0550-export.js |
| histKindCell | 37855 | 1 | — | 0550-export.js |
| histValueCell | 37863 | 1 | — | 0550-export.js |
| histSolFits | 37866 | 9 | — | 0550-export.js |
| histValueFits | 37878 | 21 | — | 0550-export.js |
| histToolFromFile | 37903 | 15 | — | 0550-export.js |
| exprForm | 37922 | 1 | — | 0550-export.js |
| histKeyExpr | 37923 | 1 | — | 0550-export.js |
| histFromComma | 37925 | 7 | — | 0550-export.js |
| histFromFile | 37936 | 6 | — | 0550-export.js |
| histExprFromFile | 37945 | 4 | — | 0550-export.js |
| histMinute | 37951 | 1 | — | 0550-export.js |
| histFileSame | 37964 | 23 | — | 0550-export.js |
| histAnswerKey | 37990 | 6 | — | 0550-export.js |
| histSameLine | 37999 | 2 | — | 0550-export.js |
| renumberRead | 38005 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38020 | 6 | — | 0550-export.js |
| parseHistoryFile | 38027 | 98 | — | 0550-export.js |
| histCsvKey | 38150 | 1 | — | 0550-export.js |
| readHistoryFile | 38159 | 85 | histPinned | 0550-export.js |
| historyFileText | 38248 | 1 | — | 0550-export.js |
| exportHistory | 38251 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38275 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38280 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38288 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38298 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38304 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38313 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38331 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38361 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38384 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38396 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38407 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38445 | 7 | — | 0570-back-pause.js |
| resetKeys | 38456 | 5 | — | 0570-back-pause.js |
| resetSheet | 38461 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38486 | 12 | — | 0570-back-pause.js |
| undoReady | 38500 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38504 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38506 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38509 | 7 | — | 0570-back-pause.js |
| resetAll | 38516 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38546 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38555 | 23 | — | 0570-back-pause.js |
| defsOf | 38578 | 1 | — | 0570-back-pause.js |
| namesGone | 38580 | 10 | — | 0570-back-pause.js |
| putBackLater | 38593 | 7 | — | 0570-back-pause.js |
| lostSheet | 38602 | 10 | — | 0570-back-pause.js |
| resetUndo | 38612 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38673 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38682 | 4 | — | 0570-back-pause.js |
| plainObj | 38686 | 1 | — | 0570-back-pause.js |
| keptInner | 38688 | 1 | — | 0570-back-pause.js |
| nameOk | 38690 | 1 | — | 0570-back-pause.js |
| textOk | 38691 | 1 | — | 0570-back-pause.js |
| defVarOk | 38692 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38693 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38696 | 2 | — | 0570-back-pause.js |
| backupValue | 38699 | 57 | — | 0570-back-pause.js |
| backupCheck | 38759 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38808 | 4 | — | 0570-back-pause.js |
| utf8Size | 38833 | 10 | — | 0570-back-pause.js |
| megabytes | 38843 | 1 | — | 0570-back-pause.js |
| groupedInt | 38844 | 1 | — | 0570-back-pause.js |
| backupOver | 38846 | 35 | — | 0570-back-pause.js |
| backupData | 38882 | 24 | — | 0570-back-pause.js |
| backupExport | 38906 | 31 | — | 0570-back-pause.js |
| backupSaved | 38938 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38952 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38970 | 13 | — | 0570-back-pause.js |
| backupArrived | 38984 | 7 | — | 0570-back-pause.js |
| backupSheet | 38992 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39022 | 1 | — | 0570-back-pause.js |
| defineEach | 39024 | 13 | — | 0570-back-pause.js |
| backupApply | 39037 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39088 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39089 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39122 | 3 | — | 0580-boot.js |
| activeSkin | 39125 | 1 | — | 0580-boot.js |
| skinFace | 39127 | 6 | — | 0580-boot.js |
| openSettingAt | 39134 | 8 | — | 0580-boot.js |
| openThemes | 39143 | 5 | — | 0580-boot.js |
| closeSkinTip | 39153 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39154 | 21 | skinTip | 0580-boot.js |
| tellBars | 39178 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39188 | 7 | — | 0580-boot.js |
| addKeyHint | 39196 | 4 | — | 0580-boot.js |
| syncKeyHints | 39200 | 6 | — | 0580-boot.js |
| fitKeyHints | 39208 | 13 | — | 0580-boot.js |
| applyTheme | 39222 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39253 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39278 | 19 | — | 0580-boot.js |
| chooseLanguage | 39300 | 5 | — | 0580-boot.js |
| langAutoLabel | 39306 | 5 | — | 0580-boot.js |
| langAutoNote | 39311 | 1 | — | 0580-boot.js |
| setLanguage | 39312 | 25 | — | 0580-boot.js |
| laterScript | 39365 | 23 | — | 0580-boot.js |
| holdTaps | 39390 | 18 | — | 0580-boot.js |
| readKatex | 39409 | 19 | — | 0580-boot.js |
| afterStart | 39429 | 1 | — | 0580-boot.js |
| boot | 39430 | 33 | — | 0580-boot.js |
| startEngine | 39465 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39467 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39512 | 7 | — | 0580-boot.js |
