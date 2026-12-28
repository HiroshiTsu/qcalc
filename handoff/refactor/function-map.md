# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,402、ページの関数の一番上の関数 1,807、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24806 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32984 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32002 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26226 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5787 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33907 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24550 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27681 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29805 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14876 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36765 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18258 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26896 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23635 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9761 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20941 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35057 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22628 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21713 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18481 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12279 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23427 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31595 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28110 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19045 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34752 | 146 | tools | 0480-tools-1.js |
| revShells | 17737 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18001 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5083 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15580 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12449 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1899 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2894 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1720 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11503 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1906 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2399 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28291 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8876 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2861 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28404 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31874 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1903 | 57 | 2 | keepLine, releaseKept |
| histSel | 1880 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1908 | 8 | 2 | liveCell, liveCellOff |
| page | 2190 | 8 | 2 | setPage, settingsChanged |
| sugData | 13618 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1882 | 5 | 2 | memAdd, memOp |
| backupTip | 38964 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1880 | 4 | 2 | closeNews, showNews |
| fromBand | 1909 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5709 | 4 | 2 | commit, commitWork |
| stopping | 5709 | 4 | 2 | commit, commitWork |
| ansLater | 574 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39029 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1880 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1908 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1979 | 2 | 2 | autoFold, foldKeys |
| refitT | 872 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 957 | 1 | 2 | openSettings, saveSettings |
| livePending | 1907 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3626 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5709 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12938 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13618 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37658 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38272 | 1 | 2 | fileSaved, saveText |
| S | 922 | 81 | 1 | openSettings |
| NF | 989 | 46 | 1 | applyNumFmt |
| commaMode | 989 | 30 | 1 | applyNumFmt |
| engineReady | 3626 | 11 | 1 | startEngine |
| ansNos | 1738 | 10 | 1 | setAnsNos |
| PRO | 1278 | 6 | 1 | proChanged |
| dualKeys | 2399 | 6 | 1 | applyDualKeys |
| keysFolded | 2443 | 6 | 1 | foldKeys |
| rpnKeys | 2354 | 5 | 1 | buildKeypad |
| histTouching | 1922 | 4 | 1 | histTouchEnd |
| digitsSeen | 29221 | 4 | 1 | digitsMark |
| histReveal | 1912 | 3 | 1 | revealHistLine |
| pinch | 2039 | 3 | 1 | bindPinch |
| engineName | 37170 | 3 | 1 | startEngine |
| ansFromPage | 584 | 2 | 1 | setAnsFromPage |
| liveRes | 1907 | 2 | 1 | showPreview |
| progEl | 2571 | 2 | 1 | progBand |
| rpnEl | 2771 | 2 | 1 | rpnPaint |
| previewTimer | 3626 | 2 | 1 | exprChanged |
| busyTimer | 5709 | 2 | 1 | commitWork |
| flashTimer | 6080 | 2 | 1 | flashRecorded |
| iRad | 15991 | 2 | 1 | computeCurveSolid |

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
| renderManual | 449 | 33 | — | 0020-helpers.js |
| manualGo | 482 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 540 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 590 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 850 | 1 | — | 0040-settings.js |
| clampText | 851 | 1 | — | 0040-settings.js |
| textFactor | 852 | 1 | — | 0040-settings.js |
| textScale | 853 | 1 | — | 0040-settings.js |
| histScale | 854 | 1 | — | 0040-settings.js |
| wrapMode | 862 | 1 | — | 0040-settings.js |
| wrapChars | 863 | 1 | — | 0040-settings.js |
| applyWrap | 864 | 5 | — | 0040-settings.js |
| applyTextSize | 874 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 890 | 5 | refitT | 0040-settings.js |
| setTextFactor | 897 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 971 | 4 | — | 0050-number-format.js |
| localeFormat | 978 | 11 | — | 0050-number-format.js |
| groupLike | 996 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1011 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1051 | 14 | — | 0050-number-format.js |
| isDigit | 1065 | 1 | — | 0050-number-format.js |
| dotInComma | 1067 | 1 | — | 0050-number-format.js |
| ungroupDots | 1073 | 5 | — | 0050-number-format.js |
| unApart | 1081 | 1 | — | 0050-number-format.js |
| toInternal | 1082 | 12 | — | 0050-number-format.js |
| basedPoint | 1095 | 1 | — | 0050-number-format.js |
| toDisplay | 1100 | 1 | — | 0050-number-format.js |
| answerDisplay | 1102 | 1 | — | 0050-number-format.js |
| withSigns | 1103 | 7 | — | 0050-number-format.js |
| displayed | 1110 | 8 | — | 0050-number-format.js |
| mathSource | 1135 | 13 | — | 0050-number-format.js |
| commaMath | 1149 | 17 | — | 0050-number-format.js |
| decSign | 1167 | 1 | — | 0050-number-format.js |
| digitSpaces | 1179 | 27 | — | 0050-number-format.js |
| groupedRun | 1209 | 11 | — | 0050-number-format.js |
| barsProblem | 1223 | 5 | — | 0050-number-format.js |
| formatProblem | 1229 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1279 | 8 | — | 0060-pro.js |
| proOffered | 1287 | 1 | — | 0060-pro.js |
| hasPro | 1288 | 1 | — | 0060-pro.js |
| proGate | 1359 | 6 | — | 0060-pro.js |
| maxPrecision | 1365 | 1 | — | 0060-pro.js |
| try3dLeft | 1375 | 4 | — | 0060-pro.js |
| can3d | 1379 | 1 | — | 0060-pro.js |
| may3d | 1381 | 1 | — | 0060-pro.js |
| open3dOk | 1383 | 6 | — | 0060-pro.js |
| startTry3d | 1389 | 6 | — | 0060-pro.js |
| endTry3d | 1396 | 7 | — | 0060-pro.js |
| showTry3d | 1403 | 1 | — | 0060-pro.js |
| trycadLeft | 1408 | 1 | — | 0060-pro.js |
| trycadMark | 1412 | 1 | — | 0060-pro.js |
| trycadWasOn | 1413 | 1 | — | 0060-pro.js |
| cadOk | 1414 | 12 | — | 0060-pro.js |
| endTrycad | 1426 | 6 | — | 0060-pro.js |
| left3d | 1434 | 6 | — | 0060-pro.js |
| reviewApi | 1464 | 4 | — | 0060-pro.js |
| reviewRec | 1468 | 1 | — | 0060-pro.js |
| installTime | 1476 | 6 | — | 0060-pro.js |
| reviewWhy | 1483 | 22 | — | 0060-pro.js |
| reviewMoment | 1506 | 6 | — | 0060-pro.js |
| askReview | 1512 | 6 | — | 0060-pro.js |
| reviewNote | 1518 | 1 | — | 0060-pro.js |
| noteUse | 1524 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1529 | 9 | — | 0060-pro.js |
| reviewDone | 1539 | 7 | — | 0060-pro.js |
| decimalsOnly | 1553 | 1 | — | 0060-pro.js |
| withFraction | 1555 | 1 | — | 0060-pro.js |
| optsFor | 1556 | 4 | — | 0060-pro.js |
| addNotes | 1563 | 4 | — | 0060-pro.js |
| exactBeside | 1570 | 4 | — | 0060-pro.js |
| plainerForms | 1574 | 19 | — | 0060-pro.js |
| engineOpts | 1593 | 7 | — | 0060-pro.js |
| timeLimit | 1625 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1643 | 14 | — | 0070-history.js |
| histLineCheck | 1685 | 16 | — | 0070-history.js |
| validAnsNo | 1701 | 1 | — | 0070-history.js |
| histNoOf | 1719 | 1 | — | 0070-history.js |
| numberLines | 1722 | 6 | histNo | 0070-history.js |
| ansSkip | 1737 | 1 | — | 0070-history.js |
| setAnsNos | 1746 | 4 | ansNos | 0070-history.js |
| ansOf | 1752 | 13 | — | 0070-history.js |
| ansFollowHistory | 1767 | 9 | — | 0070-history.js |
| ansOfNow | 1777 | 7 | — | 0070-history.js |
| keepAsAns | 1786 | 15 | — | 0070-history.js |
| ansAgain | 1801 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1824 | 6 | — | 0070-history.js |
| ansNowAt | 1831 | 6 | — | 0070-history.js |
| toAsk | 1852 | 1 | — | 0070-history.js |
| askUses | 1853 | 16 | — | 0070-history.js |
| saveHistoryNow | 1870 | 1 | — | 0070-history.js |
| trimHistory | 1873 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1933 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1939 | 1 | — | 0080-elements-1.js |
| histUser | 1940 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1941 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1967 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1982 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1993 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2015 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2021 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2040 | 1 | — | 0080-elements-1.js |
| pinchApply | 2043 | 9 | — | 0080-elements-1.js |
| freezeLong | 2056 | 9 | — | 0080-elements-1.js |
| thawLong | 2065 | 1 | — | 0080-elements-1.js |
| bindPinch | 2066 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2176 | 1 | — | 0080-elements-1.js |
| makeKey | 2215 | 46 | — | 0080-elements-1.js |
| bindPress | 2264 | 25 | — | 0080-elements-1.js |
| openVarPop | 2292 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2304 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2310 | 1 | — | 0080-elements-1.js |
| symPage | 2314 | 23 | — | 0080-elements-1.js |
| symFields | 2338 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2355 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2401 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2424 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2425 | 12 | — | 0080-elements-1.js |
| foldKeys | 2444 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2460 | 35 | — | 0080-elements-1.js |
| setPage | 2495 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2508 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2521 | 9 | — | 0080-elements-1.js |
| progOn | 2541 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2542 | 4 | — | 0080-elements-1.js |
| progType | 2547 | 7 | — | 0080-elements-1.js |
| progInt | 2555 | 5 | — | 0080-elements-1.js |
| progParts | 2560 | 11 | — | 0080-elements-1.js |
| progBand | 2572 | 10 | progEl | 0080-elements-1.js |
| progSave | 2582 | 1 | — | 0080-elements-1.js |
| rpnClean | 2598 | 10 | — | 0080-elements-1.js |
| rpnItem | 2609 | 8 | — | 0080-elements-1.js |
| rpnLine | 2618 | 1 | — | 0080-elements-1.js |
| rpnFill | 2620 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2627 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2634 | 1 | — | 0080-elements-1.js |
| rpnSave | 2636 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2637 | 1 | — | 0080-elements-1.js |
| rpnKey | 2641 | 7 | — | 0080-elements-1.js |
| rpnArg | 2651 | 14 | — | 0080-elements-1.js |
| rpnWork | 2668 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2678 | 1 | — | 0080-elements-1.js |
| rpnTake | 2679 | 16 | — | 0080-elements-1.js |
| rpnOp | 2695 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2720 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2731 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2742 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2748 | 7 | — | 0080-elements-1.js |
| rpnShown | 2759 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2772 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2801 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2804 | 6 | — | 0080-elements-1.js |
| progRefresh | 2811 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2816 | 37 | — | 0080-elements-1.js |
| offerUndo | 2862 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2867 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2885 | 6 | — | 0080-elements-1.js |
| nfOpts | 2895 | 1 | — | 0080-elements-1.js |
| tgt | 2899 | 1 | — | 0080-elements-1.js |
| boxed | 2899 | 1 | — | 0080-elements-1.js |
| targetChanged | 2902 | 1 | — | 0080-elements-1.js |
| boxSelected | 2904 | 1 | — | 0080-elements-1.js |
| stepOver | 2906 | 1 | — | 0080-elements-1.js |
| insert | 2907 | 34 | — | 0080-elements-1.js |
| naturalKey | 2946 | 17 | — | 0080-elements-1.js |
| naturalMove | 2965 | 11 | — | 0080-elements-1.js |
| mlOn | 2984 | 1 | — | 0080-elements-1.js |
| mlSetup | 2995 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3026 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3028 | 1 | — | 0080-elements-1.js |
| mlFromField | 3032 | 22 | — | 0080-elements-1.js |
| mlPlain | 3054 | 5 | — | 0080-elements-1.js |
| mlChanged | 3061 | 9 | — | 0080-elements-1.js |
| mlText | 3070 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3071 | 2 | — | 0080-elements-1.js |
| mlWords | 3074 | 5 | — | 0080-elements-1.js |
| mlInsert | 3080 | 14 | — | 0080-elements-1.js |
| mlAction | 3095 | 8 | — | 0080-elements-1.js |
| action | 3103 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3193 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3312 | 14 | — | 0080-elements-1.js |
| autosize | 3326 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3348 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3355 | 15 | — | 0080-elements-1.js |
| revealX | 3370 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3393 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3428 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3429 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3465 | 1 | — | 0086-key-modes.js |
| kmParen | 3467 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3473 | 5 | — | 0086-key-modes.js |
| kmBuild | 3478 | 12 | — | 0086-key-modes.js |
| firstModes | 3491 | 5 | — | 0086-key-modes.js |
| kmTitle | 3496 | 1 | — | 0086-key-modes.js |
| kmChoose | 3497 | 5 | — | 0086-key-modes.js |
| kmSet | 3502 | 4 | — | 0086-key-modes.js |
| kmSync | 3507 | 23 | — | 0086-key-modes.js |
| kmLeave | 3531 | 1 | — | 0086-key-modes.js |
| focusExpr | 3532 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3546 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3565 | 9 | — | 0090-elements-2.js |
| givenExpr | 3581 | 35 | — | 0090-elements-2.js |
| normalizeField | 3616 | 7 | — | 0090-elements-2.js |
| noteField | 3633 | 9 | — | 0090-elements-2.js |
| stepField | 3642 | 13 | — | 0090-elements-2.js |
| syncTyping | 3657 | 1 | — | 0090-elements-2.js |
| exprChanged | 3658 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3679 | 1 | — | 0090-elements-2.js |
| asRead | 3680 | 1 | — | 0090-elements-2.js |
| treeProblem | 3682 | 25 | — | 0090-elements-2.js |
| isOpen | 3708 | 1 | — | 0090-elements-2.js |
| updateMathView | 3712 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3745 | 9 | — | 0090-elements-2.js |
| mathMarks | 3757 | 9 | — | 0090-elements-2.js |
| naturalSource | 3772 | 8 | — | 0090-elements-2.js |
| revealAt | 3780 | 10 | — | 0090-elements-2.js |
| revealIn | 3791 | 5 | — | 0090-elements-2.js |
| inputNotes | 3842 | 72 | — | 0090-elements-2.js |
| withNotes | 3916 | 10 | — | 0090-elements-2.js |
| previewFor | 3928 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3953 | 9 | — | 0090-elements-2.js |
| previewRefs | 3965 | 9 | — | 0090-elements-2.js |
| stopPreview | 3976 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3977 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4016 | 17 | — | 0090-elements-2.js |
| resultOf | 4035 | 1 | — | 0090-elements-2.js |
| shownText | 4036 | 6 | — | 0090-elements-2.js |
| displayResult | 4042 | 7 | — | 0090-elements-2.js |
| typedAgain | 4053 | 5 | — | 0090-elements-2.js |
| copyResultText | 4058 | 5 | — | 0090-elements-2.js |
| latexOf | 4066 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4100 | 20 | — | 0090-elements-2.js |
| ungroupText | 4122 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4128 | 4 | — | 0090-elements-2.js |
| resultText | 4132 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4143 | 40 | — | 0090-elements-2.js |
| supText | 4196 | 1 | — | 0090-elements-2.js |
| topApprox | 4198 | 13 | — | 0090-elements-2.js |
| answerWords | 4214 | 6 | — | 0090-elements-2.js |
| resultLines | 4221 | 7 | — | 0090-elements-2.js |
| hasUnits | 4229 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4237 | 7 | — | 0090-elements-2.js |
| numberNodes | 4247 | 41 | — | 0090-elements-2.js |
| plainInto | 4289 | 14 | — | 0090-elements-2.js |
| groupText | 4309 | 14 | — | 0090-elements-2.js |
| mathWords | 4327 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4391 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4422 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4459 | 7 | — | 0090-elements-2.js |
| showResult | 4466 | 20 | — | 0090-elements-2.js |
| showReply | 4486 | 1 | — | 0090-elements-2.js |
| fitLines | 4489 | 34 | — | 0090-elements-2.js |
| isMathWord | 4526 | 1 | — | 0090-elements-2.js |
| mathResult | 4529 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4740 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4741 | 6 | — | 0090-elements-2.js |
| argName | 4827 | 8 | — | 0090-elements-2.js |
| argNames | 4835 | 1 | — | 0090-elements-2.js |
| kindText | 4836 | 7 | — | 0090-elements-2.js |
| localMessage | 4845 | 16 | — | 0090-elements-2.js |
| sayable | 4869 | 1 | — | 0090-elements-2.js |
| POLE | 4870 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4871 | 1 | — | 0090-elements-2.js |
| typedCall | 4873 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4877 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4888 | 1 | — | 0100-giac-1.js |
| casKind | 4892 | 4 | — | 0100-giac-1.js |
| lateReply | 4896 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4898 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4911 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4912 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4922 | 7 | — | 0100-giac-1.js |
| casHint | 4930 | 13 | — | 0100-giac-1.js |
| casLoad | 4946 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4950 | 9 | — | 0100-giac-1.js |
| casFailText | 4961 | 1 | — | 0100-giac-1.js |
| casPlain | 4968 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4969 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4974 | 6 | — | 0100-giac-1.js |
| casChecks | 4983 | 1 | — | 0100-giac-1.js |
| casSame | 4984 | 1 | — | 0100-giac-1.js |
| casClose | 4984 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4985 | 1 | — | 0100-giac-1.js |
| casCheck | 4985 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4992 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5022 | 21 | — | 0100-giac-1.js |
| casAngled | 5048 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5054 | 16 | — | 0100-giac-1.js |
| casSigned | 5073 | 9 | — | 0100-giac-1.js |
| casTry | 5083 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5231 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5254 | 65 | — | 0100-giac-1.js |
| whyNone | 5320 | 6 | — | 0100-giac-1.js |
| topArgs | 5327 | 10 | — | 0100-giac-1.js |
| orderNote | 5339 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5342 | 1 | — | 0100-giac-1.js |
| engineForm | 5343 | 1 | — | 0100-giac-1.js |
| exactAgain | 5354 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5365 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5403 | 15 | — | 0100-giac-1.js |
| quantityName | 5418 | 1 | — | 0100-giac-1.js |
| dimText | 5420 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5432 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5442 | 11 | — | 0100-giac-1.js |
| targetOf | 5454 | 19 | — | 0100-giac-1.js |
| dimSum | 5474 | 1 | — | 0100-giac-1.js |
| powersOf | 5475 | 1 | — | 0100-giac-1.js |
| sourceOf | 5477 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5496 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5497 | 1 | — | 0100-giac-1.js |
| otherKind | 5498 | 1 | — | 0100-giac-1.js |
| nearKind | 5501 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5559 | 25 | — | 0100-giac-1.js |
| showPreview | 5592 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5604 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5605 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5606 | 39 | — | 0100-giac-1.js |
| inchHint | 5648 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5662 | 1 | — | 0100-giac-1.js |
| symbolNote | 5665 | 21 | — | 0100-giac-1.js |
| inNote | 5687 | 4 | — | 0100-giac-1.js |
| inchNote | 5691 | 10 | — | 0100-giac-1.js |
| cutMessage | 5702 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5724 | 1 | — | 0100-giac-1.js |
| fieldStep | 5725 | 1 | — | 0100-giac-1.js |
| later | 5726 | 1 | — | 0100-giac-1.js |
| waits | 5727 | 1 | — | 0100-giac-1.js |
| commit | 5748 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5767 | 5 | — | 0100-giac-1.js |
| unanswered | 5774 | 7 | — | 0100-giac-1.js |
| exactCame | 5784 | 3 | — | 0100-giac-1.js |
| commitWork | 5787 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6072 | 1 | — | 0100-giac-1.js |
| keptStale | 6073 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6077 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6081 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6091 | 12 | — | 0100-giac-1.js |
| keepLine | 6103 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6144 | 20 | — | 0100-giac-1.js |
| releaseKept | 6166 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6198 | 1 | — | 0100-giac-1.js |
| keptCut | 6205 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6256 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6281 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6314 | 16 | — | 0100-giac-1.js |
| definitionKept | 6332 | 23 | — | 0100-giac-1.js |
| definitionMade | 6355 | 11 | — | 0100-giac-1.js |
| setInput | 6366 | 12 | — | 0100-giac-1.js |
| hasAns | 6384 | 1 | — | 0110-giac-2.js |
| ansResolved | 6385 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6406 | 7 | — | 0110-giac-2.js |
| announce | 6438 | 7 | — | 0110-giac-2.js |
| formBoxes | 6471 | 1 | — | 0110-giac-2.js |
| cfRow | 6473 | 1 | — | 0110-giac-2.js |
| cfCol | 6474 | 1 | — | 0110-giac-2.js |
| cfOp | 6475 | 1 | — | 0110-giac-2.js |
| cfBig | 6476 | 1 | — | 0110-giac-2.js |
| cfT | 6477 | 1 | — | 0110-giac-2.js |
| cfLbl | 6478 | 1 | — | 0110-giac-2.js |
| textWidth | 6578 | 1 | — | 0110-giac-2.js |
| cfTeX | 6580 | 1 | — | 0110-giac-2.js |
| renderTeX | 6581 | 4 | — | 0110-giac-2.js |
| scanBox | 6589 | 11 | — | 0110-giac-2.js |
| boxText | 6601 | 5 | — | 0110-giac-2.js |
| asUnknown | 6609 | 5 | — | 0110-giac-2.js |
| formUnknown | 6617 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6619 | 9 | — | 0110-giac-2.js |
| formVar | 6629 | 5 | — | 0110-giac-2.js |
| formValue | 6634 | 10 | — | 0110-giac-2.js |
| eqNames | 6645 | 4 | — | 0110-giac-2.js |
| countEq | 6649 | 1 | — | 0110-giac-2.js |
| formProblems | 6651 | 36 | — | 0110-giac-2.js |
| formMissing | 6688 | 9 | — | 0110-giac-2.js |
| openForm | 6698 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6821 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6883 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6907 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6957 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6961 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6996 | 7 | — | 0110-giac-2.js |
| showCellPos | 7003 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7008 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7037 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7047 | 1 | — | 0110-giac-2.js |
| buildEquations | 7048 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7082 | 2 | — | 0110-giac-2.js |
| removeEquation | 7084 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7095 | 6 | — | 0110-giac-2.js |
| eqSide | 7102 | 5 | — | 0110-giac-2.js |
| solveExpr | 7107 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7121 | 4 | — | 0110-giac-2.js |
| closeForm | 7125 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7137 | 4 | — | 0110-giac-2.js |
| focusBox | 7144 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7153 | 11 | — | 0110-giac-2.js |
| formEnter | 7167 | 17 | — | 0110-giac-2.js |
| formChanged | 7184 | 68 | — | 0110-giac-2.js |
| revealResult | 7256 | 14 | — | 0110-giac-2.js |
| formInsert | 7271 | 17 | — | 0110-giac-2.js |
| formCalculate | 7288 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7321 | 8 | — | 0110-giac-2.js |
| formRestore | 7329 | 8 | — | 0110-giac-2.js |
| formRemember | 7338 | 19 | — | 0110-giac-2.js |
| keepDraft | 7360 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7365 | 5 | — | 0110-giac-2.js |
| formStep | 7371 | 14 | — | 0110-giac-2.js |
| formClear | 7385 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7396 | 23 | — | 0110-giac-2.js |
| matrixCells | 7420 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7430 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7443 | 8 | — | 0110-giac-2.js |
| tableIn | 7460 | 18 | — | 0110-giac-2.js |
| splitRow | 7478 | 1 | — | 0110-giac-2.js |
| pasteValue | 7494 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7502 | 10 | — | 0110-giac-2.js |
| pastedValues | 7513 | 7 | — | 0110-giac-2.js |
| pastedCells | 7521 | 8 | — | 0110-giac-2.js |
| pasteText | 7531 | 6 | — | 0110-giac-2.js |
| clipApi | 7540 | 1 | — | 0110-giac-2.js |
| clipShow | 7543 | 4 | — | 0110-giac-2.js |
| clipLook | 7547 | 8 | — | 0110-giac-2.js |
| clipPaste | 7555 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7568 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7637 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7646 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7675 | 27 | — | 0110-giac-2.js |
| parseBlock | 7703 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7717 | 21 | — | 0110-giac-2.js |
| formPaste | 7738 | 28 | — | 0110-giac-2.js |
| splitTop | 7768 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7779 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7822 | 9 | — | 0110-giac-2.js |
| hasX | 7837 | 1 | — | 0110-giac-2.js |
| r6 | 7838 | 1 | — | 0110-giac-2.js |
| eqVars | 7839 | 4 | — | 0110-giac-2.js |
| formGraphable | 7843 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7863 | 12 | — | 0110-giac-2.js |
| around | 7875 | 1 | — | 0110-giac-2.js |
| pairText | 7877 | 1 | — | 0110-giac-2.js |
| formGraph | 7878 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7962 | 11 | — | 0120-giac-3.js |
| plotSystem | 7974 | 15 | — | 0120-giac-3.js |
| matrixRows | 8000 | 15 | — | 0120-giac-3.js |
| graphRoute | 8015 | 39 | — | 0120-giac-3.js |
| graphOf | 8054 | 23 | — | 0120-giac-3.js |
| graphLabel | 8078 | 2 | — | 0120-giac-3.js |
| plottable | 8085 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8094 | 1 | — | 0120-giac-3.js |
| beforeClose | 8096 | 4 | — | 0120-giac-3.js |
| selectBox | 8102 | 17 | — | 0120-giac-3.js |
| firstPart | 8121 | 1 | — | 0120-giac-3.js |
| referenceParts | 8135 | 1 | — | 0120-giac-3.js |
| referenceText | 8136 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8137 | 1 | — | 0120-giac-3.js |
| lineRefs | 8139 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8140 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8167 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8189 | 1 | — | 0120-giac-3.js |
| asValue | 8192 | 1 | — | 0120-giac-3.js |
| refsPut | 8194 | 23 | — | 0120-giac-3.js |
| putAns | 8223 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8234 | 1 | — | 0120-giac-3.js |
| isOwnName | 8245 | 1 | — | 0120-giac-3.js |
| ansApart | 8246 | 1 | — | 0120-giac-3.js |
| ansFixed | 8247 | 12 | — | 0120-giac-3.js |
| ansNot | 8259 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8273 | 1 | — | 0120-giac-3.js |
| hasConstant | 8306 | 4 | — | 0120-giac-3.js |
| rowValue | 8311 | 9 | — | 0120-giac-3.js |
| wrapValue | 8325 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8328 | 7 | — | 0120-giac-3.js |
| roundHowText | 8336 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8342 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8348 | 1 | — | 0120-giac-3.js |
| sureZeros | 8353 | 5 | — | 0120-giac-3.js |
| farFrom | 8359 | 8 | — | 0120-giac-3.js |
| halfUlp | 8368 | 1 | — | 0120-giac-3.js |
| keptValue | 8376 | 11 | — | 0120-giac-3.js |
| applyUnc | 8389 | 1 | — | 0120-giac-3.js |
| settlePM | 8394 | 1 | — | 0120-giac-3.js |
| settleUnc | 8399 | 24 | — | 0120-giac-3.js |
| pmRight | 8440 | 1 | — | 0120-giac-3.js |
| lossKind | 8441 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8456 | 1 | — | 0120-giac-3.js |
| lossFound | 8460 | 18 | — | 0120-giac-3.js |
| settleLoss | 8480 | 35 | — | 0120-giac-3.js |
| lossPreview | 8517 | 6 | — | 0120-giac-3.js |
| decParts | 8525 | 1 | — | 0120-giac-3.js |
| sigDigits | 8527 | 1 | — | 0120-giac-3.js |
| roundSig | 8529 | 1 | — | 0120-giac-3.js |
| decAgree | 8531 | 1 | — | 0120-giac-3.js |
| curPrecision | 8533 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8537 | 1 | — | 0120-giac-3.js |
| ansBack | 8553 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8571 | 1 | — | 0120-giac-3.js |
| bigGet | 8577 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8580 | 1 | — | 0120-giac-3.js |
| bigTried | 8581 | 1 | — | 0120-giac-3.js |
| hpGet | 8582 | 1 | — | 0120-giac-3.js |
| selUnc | 8586 | 5 | — | 0120-giac-3.js |
| lineUsable | 8592 | 1 | — | 0120-giac-3.js |
| refApprox | 8594 | 7 | — | 0120-giac-3.js |
| refineRefs | 8605 | 36 | — | 0120-giac-3.js |
| askExact | 8651 | 8 | — | 0120-giac-3.js |
| askValue | 8659 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8675 | 23 | — | 0120-giac-3.js |
| knowSure | 8700 | 26 | — | 0120-giac-3.js |
| sureRefs | 8727 | 6 | — | 0120-giac-3.js |
| lineAgain | 8738 | 1 | — | 0120-giac-3.js |
| ungrouped | 8739 | 1 | — | 0120-giac-3.js |
| bigExact | 8740 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8781 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8793 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8799 | 4 | — | 0120-giac-3.js |
| insertResult | 8804 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8843 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8852 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8854 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8860 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8861 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8869 | 1 | — | 0120-giac-3.js |
| renderHistory | 8877 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8916 | 4 | — | 0120-giac-3.js |
| drawOlder | 8920 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8935 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8939 | 12 | — | 0120-giac-3.js |
| historyItem | 8952 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9015 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9041 | 16 | — | 0120-giac-3.js |
| oneItems | 9064 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9065 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9066 | 11 | — | 0120-giac-3.js |
| oneLines | 9077 | 14 | — | 0120-giac-3.js |
| edgeFade | 9093 | 6 | — | 0120-giac-3.js |
| fadeSel | 9103 | 1 | — | 0120-giac-3.js |
| fadesIn | 9104 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9117 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9129 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9160 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9212 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9213 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9221 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9256 | 1 | — | 0120-giac-3.js |
| historyMenu | 9257 | 93 | — | 0120-giac-3.js |
| functionOfX | 9353 | 8 | — | 0120-giac-3.js |
| outerParens | 9362 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9381 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9440 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9450 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9460 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9473 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9478 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9490 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9492 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9505 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9508 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9528 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9534 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9535 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9542 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9572 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9573 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9577 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9595 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9713 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9761 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9952 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10014 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10049 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10070 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11184 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11198 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11201 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11207 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11208 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11225 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11229 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11230 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11242 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11252 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11314 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11354 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11487 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11529 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11536 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11537 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11549 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11550 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11551 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11552 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11558 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11584 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11598 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11605 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11621 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11690 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11732 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11741 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11750 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11759 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11769 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11785 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11793 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11799 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11815 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11820 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11832 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11833 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11835 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11838 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11844 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11857 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11858 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11860 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11867 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11888 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11899 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11904 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11925 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11935 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11945 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11952 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11960 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11961 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12010 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12014 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12024 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12073 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12091 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12092 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12093 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12094 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12097 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12102 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12109 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12112 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12125 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12127 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12138 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12146 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12174 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12176 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12190 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12206 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12240 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12254 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12261 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12262 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12274 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12279 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12441 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12451 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12469 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12478 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12499 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12505 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12526 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12532 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12542 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12557 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12589 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12594 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12633 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12663 | 4 | — | 0150-a-line-of-the.js |
| layers | 12667 | 17 | — | 0150-a-line-of-the.js |
| panel | 12686 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12731 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12806 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12814 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12831 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12882 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12912 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12939 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12944 | 14 | — | 0160-examples.js |
| runStarter | 12958 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12968 | 1 | — | 0160-examples.js |
| useExample | 13110 | 4 | — | 0160-examples.js |
| openExamples | 13114 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13150 | 8 | — | 0170-catalogs.js |
| readCatalog | 13165 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13231 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13239 | 7 | — | 0170-catalogs.js |
| catName | 13287 | 1 | — | 0170-catalogs.js |
| openCatalog | 13457 | 68 | — | 0170-catalogs.js |
| localName | 13530 | 8 | — | 0170-catalogs.js |
| catalogRow | 13538 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13578 | 6 | — | 0170-catalogs.js |
| argSep | 13586 | 1 | — | 0170-catalogs.js |
| syntaxText | 13587 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13598 | 4 | — | 0170-catalogs.js |
| useItem | 13602 | 5 | — | 0170-catalogs.js |
| unitText | 13645 | 5 | — | 0170-catalogs.js |
| loadSugData | 13650 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13657 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13685 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13701 | 15 | — | 0170-catalogs.js |
| unitsIn | 13718 | 14 | — | 0170-catalogs.js |
| unitNote | 13732 | 1 | — | 0170-catalogs.js |
| conversionChips | 13770 | 13 | — | 0170-catalogs.js |
| nameChips | 13785 | 40 | — | 0170-catalogs.js |
| unitCategory | 13826 | 4 | — | 0170-catalogs.js |
| showSuggest | 13830 | 11 | — | 0170-catalogs.js |
| applySuggest | 13842 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13869 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13911 | 62 | — | 0170-catalogs.js |
| argContext | 13979 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13997 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14034 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14066 | 1 | — | 0180-plot.js |
| topParts | 14068 | 12 | — | 0180-plot.js |
| topEquals | 14081 | 9 | — | 0180-plot.js |
| polarText | 14091 | 1 | — | 0180-plot.js |
| lineItems | 14093 | 28 | — | 0180-plot.js |
| equal2dKey | 14125 | 1 | — | 0180-plot.js |
| equal2dFor | 14126 | 9 | — | 0180-plot.js |
| plotItems | 14135 | 7 | — | 0180-plot.js |
| itemDefines | 14145 | 1 | — | 0180-plot.js |
| boxKind | 14160 | 1 | — | 0180-plot.js |
| tRange | 14162 | 1 | — | 0180-plot.js |
| sampleCurve | 14164 | 28 | — | 0180-plot.js |
| marchCells | 14194 | 48 | — | 0180-plot.js |
| gridAxis | 14242 | 1 | — | 0180-plot.js |
| computeImplicit | 14244 | 50 | — | 0180-plot.js |
| implicitWindow | 14295 | 8 | — | 0180-plot.js |
| shownExpr | 14306 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14318 | 1 | — | 0190-sliders.js |
| fkLetters | 14321 | 4 | — | 0190-sliders.js |
| sliderLetters | 14325 | 10 | — | 0190-sliders.js |
| withSliders | 14336 | 4 | — | 0190-sliders.js |
| sliderOf | 14343 | 9 | — | 0190-sliders.js |
| sliderSet | 14352 | 5 | — | 0190-sliders.js |
| sliderValues | 14357 | 5 | — | 0190-sliders.js |
| sliderShown | 14362 | 1 | — | 0190-sliders.js |
| sliderBox | 14365 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14493 | 22 | — | 0190-sliders.js |
| sliderGif | 14517 | 39 | — | 0190-sliders.js |
| frameWithBand | 14557 | 12 | — | 0190-sliders.js |
| closedCurve | 14571 | 6 | — | 0190-sliders.js |
| selfCrossings | 14583 | 35 | — | 0190-sliders.js |
| crossesItself | 14618 | 40 | — | 0190-sliders.js |
| polarCover | 14667 | 42 | — | 0190-sliders.js |
| overlapShare | 14709 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14749 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14780 | 1 | — | 0190-sliders.js |
| curveValue | 14781 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14802 | 23 | — | 0190-sliders.js |
| computeCurves | 14825 | 12 | — | 0190-sliders.js |
| curvesBox | 14838 | 8 | — | 0190-sliders.js |
| drawCurves | 14846 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14866 | 10 | — | 0190-sliders.js |
| openPlot | 14876 | 213 | — | 0190-sliders.js |
| openPlotWith | 15097 | 30 | — | 0190-sliders.js |
| askEngine | 15132 | 4 | — | 0190-sliders.js |
| askNumber | 15141 | 4 | — | 0190-sliders.js |
| askText | 15147 | 1 | — | 0190-sliders.js |
| withoutC | 15151 | 8 | — | 0190-sliders.js |
| applyPending | 15160 | 45 | — | 0190-sliders.js |
| compute | 15205 | 98 | — | 0190-sliders.js |
| autoView | 15303 | 50 | — | 0190-sliders.js |
| ctlRoom | 15354 | 4 | — | 0190-sliders.js |
| withoutRoom | 15359 | 5 | — | 0190-sliders.js |
| gifRoom | 15365 | 5 | — | 0190-sliders.js |
| niceStep | 15370 | 6 | — | 0190-sliders.js |
| fmt | 15377 | 7 | — | 0190-sliders.js |
| gridValues | 15386 | 8 | — | 0190-sliders.js |
| viewOk | 15395 | 4 | — | 0190-sliders.js |
| draw | 15399 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15510 | 27 | — | 0190-sliders.js |
| shortValue | 15539 | 10 | — | 0190-sliders.js |
| zoom | 15549 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15580 | 134 | — | 0190-sliders.js |
| showPoint | 15714 | 22 | — | 0190-sliders.js |
| setItems | 15737 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15769 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15817 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15818 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15823 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15839 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15843 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15844 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15859 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15888 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15902 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15927 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15989 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15994 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15995 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15997 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16001 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16013 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16027 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16033 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16042 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16068 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16086 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16110 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16122 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16131 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16134 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16136 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16144 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16164 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16187 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16195 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16197 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16211 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16237 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16239 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16245 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16267 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16269 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16289 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16312 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16318 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16325 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16347 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16378 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16384 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16394 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16426 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16446 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16448 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16458 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16476 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16484 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16491 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16508 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16520 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16533 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16535 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16540 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16546 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16547 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16549 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16550 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16557 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16567 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16575 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16627 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16648 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16653 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16661 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16676 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16708 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16777 | 65 | — | 0230-area.js |
| syncAreaBox | 16843 | 8 | — | 0230-area.js |
| setAreaOpen | 16853 | 11 | — | 0230-area.js |
| revToggled | 16866 | 11 | — | 0230-area.js |
| revFailed | 16885 | 6 | — | 0230-area.js |
| revLit | 16891 | 1 | — | 0230-area.js |
| revTo3d | 16892 | 25 | — | 0230-area.js |
| revHint | 16919 | 13 | — | 0230-area.js |
| revReady | 16934 | 7 | — | 0230-area.js |
| buildShapes | 16945 | 27 | — | 0230-area.js |
| buildShapes2d | 16972 | 1 | — | 0230-area.js |
| drawShape2d | 16975 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16987 | 23 | — | 0230-area.js |
| areaG | 17010 | 1 | — | 0230-area.js |
| areaTyped | 17014 | 1 | — | 0230-area.js |
| areaPairChanged | 17015 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17087 | 16 | — | 0230-area.js |
| findCrossings | 17107 | 44 | — | 0230-area.js |
| crossingsOver | 17154 | 12 | — | 0230-area.js |
| short | 17167 | 1 | — | 0230-area.js |
| splitRoots | 17169 | 8 | — | 0230-area.js |
| computeArea | 17180 | 12 | — | 0230-area.js |
| areaNotDrawn | 17193 | 10 | — | 0230-area.js |
| areaKey | 17204 | 4 | — | 0230-area.js |
| showAreaMode | 17208 | 7 | — | 0230-area.js |
| setAreaMode | 17215 | 11 | — | 0230-area.js |
| revealArea | 17227 | 9 | — | 0230-area.js |
| computeAreaOnly | 17237 | 95 | — | 0230-area.js |
| seriesY | 17334 | 11 | — | 0230-area.js |
| drawArea | 17345 | 88 | — | 0230-area.js |
| fmtK | 17434 | 5 | — | 0230-area.js |
| revState | 17440 | 4 | — | 0230-area.js |
| revUndoable | 17444 | 12 | — | 0230-area.js |
| revRestore | 17456 | 7 | — | 0230-area.js |
| revOpen | 17464 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17483 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17484 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17486 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17491 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17503 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17506 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17519 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17534 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17583 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17590 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17597 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17608 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17631 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17652 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17666 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17676 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17680 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17735 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17737 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17883 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17910 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18001 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18147 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18179 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18192 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18208 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18209 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18211 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18223 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18236 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18243 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18247 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18258 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18464 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18481 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18647 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18665 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18668 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18692 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18712 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18719 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18744 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18757 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18823 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18936 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18971 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18984 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19014 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19036 | 1 | — | 0260-volume.js |
| shapeTo3d | 19038 | 7 | — | 0260-volume.js |
| buildVolume3d | 19045 | 146 | — | 0260-volume.js |
| volumeAuto | 19193 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19205 | 7 | — | 0260-volume.js |
| drawSphere | 19214 | 26 | — | 0260-volume.js |
| clearVolume | 19241 | 8 | — | 0260-volume.js |
| setVolumeShade | 19251 | 15 | — | 0260-volume.js |
| solidNow | 19274 | 7 | — | 0260-volume.js |
| showSolidValues | 19281 | 17 | — | 0260-volume.js |
| solidRefresh | 19299 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19304 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19311 | 30 | — | 0260-volume.js |
| volumeSetup | 19342 | 10 | — | 0260-volume.js |
| realRegion | 19362 | 10 | — | 0260-volume.js |
| findRealRegion | 19372 | 58 | — | 0260-volume.js |
| signChanges | 19431 | 9 | — | 0260-volume.js |
| polar | 19440 | 1 | — | 0260-volume.js |
| regionExpr | 19443 | 6 | — | 0260-volume.js |
| regionNumeric | 19451 | 10 | — | 0260-volume.js |
| regionDigits | 19462 | 1 | — | 0260-volume.js |
| regionExact | 19468 | 1 | — | 0260-volume.js |
| regionIntegral | 19471 | 8 | — | 0260-volume.js |
| aboutValue | 19480 | 1 | — | 0260-volume.js |
| computeVolume | 19483 | 32 | — | 0260-volume.js |
| encOffer | 19518 | 9 | — | 0260-volume.js |
| computeSurface | 19529 | 71 | — | 0260-volume.js |
| encD | 19623 | 1 | — | 0260-volume.js |
| encGrid | 19625 | 5 | — | 0260-volume.js |
| encParts | 19631 | 22 | — | 0260-volume.js |
| encEdge | 19655 | 14 | — | 0260-volume.js |
| nearSimples | 19670 | 12 | — | 0260-volume.js |
| nearSimple | 19682 | 1 | — | 0260-volume.js |
| shiftSq | 19684 | 1 | — | 0260-volume.js |
| encValues | 19686 | 1 | — | 0260-volume.js |
| encRound | 19688 | 39 | — | 0260-volume.js |
| encRect | 19729 | 33 | — | 0260-volume.js |
| encSum | 19764 | 28 | — | 0260-volume.js |
| encNumeric | 19794 | 6 | — | 0260-volume.js |
| encText | 19801 | 12 | — | 0260-volume.js |
| encExpr | 19815 | 13 | — | 0260-volume.js |
| encIntegral | 19830 | 20 | — | 0260-volume.js |
| encRegion | 19853 | 34 | — | 0260-volume.js |
| computeEnclosed | 19888 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19978 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19979 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19992 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20004 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20025 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20027 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20127 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20200 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20217 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20217 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20219 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20227 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20242 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20250 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20256 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20291 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20301 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20313 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20397 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20403 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20412 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20491 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20493 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20502 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20527 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20558 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20624 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20644 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20657 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20668 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20669 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20675 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20733 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20734 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20734 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20735 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20736 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20737 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20738 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20775 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20789 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20790 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20796 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20820 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20829 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20864 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20871 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20874 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20881 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20899 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20906 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20934 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20940 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20941 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21131 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21144 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21194 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21202 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21218 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21252 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21270 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21271 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21278 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21284 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21296 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21301 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21316 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21335 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21356 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21406 | 10 | — | 0290-3d-plot-1.js |
| labText | 21417 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21420 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21421 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21432 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21447 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21452 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21471 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21486 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21515 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21517 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21519 | 1 | — | 0290-3d-plot-1.js |
| digits | 21521 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21531 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21535 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21542 | 29 | — | 0290-3d-plot-1.js |
| digText | 21572 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21581 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21583 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21585 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21589 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21601 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21681 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21690 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21706 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21713 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21886 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21913 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21942 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21963 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21975 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21988 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22001 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22059 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22062 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22091 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22169 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22200 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22241 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22286 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22293 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22299 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22308 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22313 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22319 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22320 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22321 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22325 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22326 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22327 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22335 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22387 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22411 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22468 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22498 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22531 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22555 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22562 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22621 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22628 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22839 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22858 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22901 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22904 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22905 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22907 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22911 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22917 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23032 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23081 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23101 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23236 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23249 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23306 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23427 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23592 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23635 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23836 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23857 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23859 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23870 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23889 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23920 | 1 | — | 0310-3d-plot-3.js |
| pp | 23922 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23925 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23932 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23942 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23949 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23987 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24027 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24035 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24042 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24072 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24074 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24081 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24098 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24112 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24187 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24302 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24372 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24401 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24454 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24479 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24538 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24550 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24802 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24806 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25593 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25606 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25627 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25658 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25878 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25879 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25881 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25890 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25891 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25893 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25896 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25897 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25903 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25914 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25915 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25928 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25961 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25975 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25995 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26018 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26042 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26062 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26079 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26084 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26090 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26104 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26105 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26122 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26148 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26162 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26186 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26199 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26226 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26770 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26776 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26780 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26781 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26782 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26788 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26807 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26865 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26869 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26875 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26883 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26896 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27101 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27158 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27161 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27164 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27165 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27166 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27192 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27199 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27211 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27220 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27240 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27263 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27269 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27273 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27292 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27330 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27374 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27408 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27410 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27411 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27417 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27419 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27431 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27444 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27456 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27467 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27486 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27499 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27521 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27528 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27540 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27545 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27590 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27618 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27633 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27681 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27929 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27954 | 14 | — | 0380-user-definitions.js |
| noteNames | 27969 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27988 | 8 | — | 0380-user-definitions.js |
| noArgument | 27997 | 1 | — | 0380-user-definitions.js |
| savedForm | 27999 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28004 | 30 | — | 0380-user-definitions.js |
| renameDef | 28038 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28049 | 5 | — | 0380-user-definitions.js |
| defsNow | 28087 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28093 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28109 | 1 | — | 0380-user-definitions.js |
| openDefs | 28110 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28265 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28273 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28292 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28320 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28330 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28331 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28340 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28351 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28361 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28405 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28426 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28438 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28451 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28464 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28465 | 28 | — | 0400-history-search-selection.js |
| selKey | 28498 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28499 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28523 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28548 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28556 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28585 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28592 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28606 | 15 | — | 0400-history-search-selection.js |
| selMore | 28621 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28694 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28699 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28711 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28712 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28728 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28737 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28767 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28781 | 7 | — | 0410-memory-keys.js |
| showMemory | 28788 | 11 | — | 0410-memory-keys.js |
| memOp | 28805 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28824 | 1 | — | 0410-memory-keys.js |
| memRecall | 28833 | 3 | — | 0410-memory-keys.js |
| memAdd | 28838 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28908 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28922 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28939 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28944 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28961 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28971 | 5 | — | 0420-what-is-new.js |
| CARDS | 28978 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28986 | 5 | — | 0420-what-is-new.js |
| closeNews | 28993 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28994 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29038 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29061 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29062 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29065 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29076 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29078 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29106 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29112 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29120 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29125 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29134 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29184 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29186 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29202 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29212 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29222 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29230 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29232 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29253 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29275 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29293 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29302 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29319 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29322 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29328 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29337 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29347 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29358 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29383 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29387 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29394 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29415 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29416 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29430 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29436 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29442 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29457 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29561 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29568 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29596 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29602 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29611 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29618 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29625 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29631 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29636 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29641 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29642 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29643 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29652 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29657 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29668 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29675 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29699 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29702 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29719 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29750 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29760 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29765 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29768 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29771 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29775 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29786 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29805 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30027 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30044 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30046 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30054 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30058 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30065 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30074 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30081 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30088 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30111 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30112 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30116 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30128 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30142 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30204 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30237 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30324 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30337 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30374 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30376 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30378 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30381 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30388 | 1 | — | 0440-everyday-calculations.js |
| grown | 30391 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30393 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30472 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30474 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30513 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30520 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30522 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30523 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30525 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30525 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30527 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30529 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30532 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30536 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30536 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30538 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30539 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30540 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30542 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30544 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30557 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30561 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30562 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30566 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30625 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30635 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30645 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30743 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30817 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30866 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30943 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30987 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30997 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31057 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31064 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31066 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31086 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31087 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31088 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31090 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31093 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31094 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31140 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31155 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31159 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31165 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31171 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31218 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31234 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31236 | 5 | — | 0460-statistics-1.js |
| statNum | 31242 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31257 | 5 | — | 0460-statistics-1.js |
| statVal | 31266 | 4 | — | 0460-statistics-1.js |
| statPlain | 31278 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31289 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31301 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31313 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31326 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31333 | 4 | — | 0460-statistics-1.js |
| statMedian | 31343 | 1 | — | 0460-statistics-1.js |
| statSum | 31347 | 5 | — | 0460-statistics-1.js |
| statOne | 31353 | 17 | — | 0460-statistics-1.js |
| allSame | 31373 | 1 | — | 0460-statistics-1.js |
| statLine | 31376 | 17 | — | 0460-statistics-1.js |
| statR2 | 31395 | 10 | — | 0460-statistics-1.js |
| statModels | 31406 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31523 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31537 | 1 | — | 0460-statistics-1.js |
| notePut | 31538 | 1 | — | 0460-statistics-1.js |
| noteSum | 31539 | 1 | — | 0460-statistics-1.js |
| cellPut | 31542 | 1 | — | 0460-statistics-1.js |
| cellSum | 31543 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31544 | 21 | — | 0460-statistics-1.js |
| slipKey | 31593 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31595 | 155 | — | 0460-statistics-1.js |
| importDecode | 31767 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31785 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31806 | 7 | — | 0460-statistics-1.js |
| importParse | 31814 | 33 | — | 0460-statistics-1.js |
| importFailText | 31847 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31861 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31876 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31952 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31976 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31982 | 2 | — | 0460-statistics-1.js |
| noteWord | 31986 | 1 | — | 0460-statistics-1.js |
| noteUses | 31988 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32002 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32692 | 9 | — | 0470-statistics-2.js |
| DISTS | 32702 | 7 | — | 0470-statistics-2.js |
| distCheck | 32711 | 7 | — | 0470-statistics-2.js |
| distPdf | 32719 | 14 | — | 0470-statistics-2.js |
| distMoments | 32754 | 7 | — | 0470-statistics-2.js |
| distRange | 32761 | 8 | — | 0470-statistics-2.js |
| distExpr | 32775 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32790 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32810 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32853 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32881 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32897 | 8 | — | 0470-statistics-2.js |
| tickNum | 32905 | 1 | — | 0470-statistics-2.js |
| binStep | 32909 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32920 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32922 | 1 | — | 0470-statistics-2.js |
| statsNow | 32928 | 1 | — | 0470-statistics-2.js |
| statsWith | 32935 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32947 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32970 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32984 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33738 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33744 | 5 | — | 0470-statistics-2.js |
| unitKind | 33762 | 1 | — | 0470-statistics-2.js |
| convUnits | 33765 | 1 | — | 0470-statistics-2.js |
| unitShort | 33767 | 1 | — | 0470-statistics-2.js |
| unitName | 33769 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33771 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33772 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33774 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33776 | 4 | — | 0470-statistics-2.js |
| plainText | 33786 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33788 | 6 | — | 0470-statistics-2.js |
| currencySign | 33795 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33802 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33808 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33810 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33813 | 1 | — | 0470-statistics-2.js |
| unitParts | 33815 | 13 | — | 0470-statistics-2.js |
| unitWords | 33829 | 1 | — | 0470-statistics-2.js |
| unitFind | 33831 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33853 | 33 | — | 0470-statistics-2.js |
| openConverter | 33888 | 5 | — | 0470-statistics-2.js |
| convertPane | 33900 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33907 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34371 | 1 | — | 0480-tools-1.js |
| toolMatches | 34372 | 6 | — | 0480-tools-1.js |
| toolTexts | 34383 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34396 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34405 | 4 | — | 0480-tools-1.js |
| toolMoment | 34414 | 1 | — | 0480-tools-1.js |
| toolCopy | 34415 | 1 | — | 0480-tools-1.js |
| toolKeep | 34416 | 1 | — | 0480-tools-1.js |
| toolMemo | 34418 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34419 | 1 | — | 0480-tools-1.js |
| itApi | 34420 | 8 | — | 0480-tools-1.js |
| loadCAD | 34429 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34435 | 4 | — | 0480-tools-1.js |
| cadApi | 34439 | 12 | — | 0480-tools-1.js |
| openCAD | 34451 | 4 | — | 0480-tools-1.js |
| pickCad | 34457 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34482 | 8 | — | 0480-tools-1.js |
| cadArrived | 34490 | 26 | — | 0480-tools-1.js |
| loadAR | 34517 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34520 | 4 | — | 0480-tools-1.js |
| arApi | 34526 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34533 | 3 | — | 0480-tools-1.js |
| loadTech | 34539 | 4 | — | 0480-tools-1.js |
| jsonOf | 34543 | 1 | — | 0480-tools-1.js |
| techApi | 34544 | 23 | — | 0480-tools-1.js |
| openTech | 34567 | 3 | — | 0480-tools-1.js |
| openToolLine | 34571 | 1 | — | 0480-tools-1.js |
| itKindOf | 34576 | 17 | — | 0480-tools-1.js |
| itWork | 34593 | 4 | — | 0480-tools-1.js |
| itPreview | 34598 | 8 | — | 0480-tools-1.js |
| itCommit | 34607 | 13 | — | 0480-tools-1.js |
| updateItBand | 34623 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34639 | 3 | — | 0480-tools-1.js |
| useTool | 34642 | 11 | — | 0480-tools-1.js |
| toolRow | 34653 | 5 | — | 0480-tools-1.js |
| openTools | 34658 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34724 | 2 | — | 0480-tools-1.js |
| PV | 34727 | 23 | — | 0480-tools-1.js |
| PHYS | 34752 | 146 | — | 0480-tools-1.js |
| typedSig | 34900 | 8 | — | 0480-tools-1.js |
| sigRound | 34912 | 17 | — | 0480-tools-1.js |
| unitShow | 34930 | 1 | — | 0480-tools-1.js |
| supNum | 34931 | 1 | — | 0480-tools-1.js |
| unitDim | 34934 | 8 | — | 0480-tools-1.js |
| closedExpr | 34945 | 1 | — | 0480-tools-1.js |
| physValue | 34946 | 16 | — | 0480-tools-1.js |
| physParse | 34963 | 6 | — | 0480-tools-1.js |
| physAsk | 34982 | 1 | — | 0480-tools-1.js |
| physGate | 34984 | 21 | — | 0480-tools-1.js |
| physSolve | 35005 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35057 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35254 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35255 | 1 | — | 0480-tools-1.js |
| prRng | 35258 | 5 | — | 0480-tools-1.js |
| prGcd | 35263 | 1 | — | 0480-tools-1.js |
| prQ | 35264 | 1 | — | 0480-tools-1.js |
| prQtext | 35265 | 1 | — | 0480-tools-1.js |
| prPoly | 35268 | 9 | — | 0480-tools-1.js |
| prMake | 35278 | 75 | — | 0480-tools-1.js |
| prSteps | 35354 | 1 | — | 0480-tools-1.js |
| prAsk | 35355 | 6 | — | 0480-tools-1.js |
| prAnswer | 35362 | 8 | — | 0480-tools-1.js |
| prParts | 35371 | 7 | — | 0480-tools-1.js |
| prJudge | 35379 | 23 | — | 0480-tools-1.js |
| prHint | 35403 | 11 | — | 0480-tools-1.js |
| prRedo | 35414 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35415 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35416 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35420 | 2 | — | 0480-tools-1.js |
| prIsIT | 35422 | 1 | — | 0480-tools-1.js |
| prSub | 35423 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35424 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35425 | 76 | — | 0480-tools-1.js |
| prAskIT | 35501 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35527 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35539 | 18 | — | 0480-tools-1.js |
| prHintIT | 35558 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35586 | 32 | — | 0480-tools-1.js |
| itGoName | 35734 | 6 | — | 0490-tools-2.js |
| itGo | 35740 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35745 | 23 | — | 0490-tools-2.js |
| openITIndex | 35768 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35782 | 13 | — | 0490-tools-2.js |
| prPrint | 35795 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35805 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35915 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35999 | 1 | — | 0490-tools-2.js |
| cardOf | 36008 | 1 | — | 0490-tools-2.js |
| levelName | 36009 | 1 | — | 0490-tools-2.js |
| openLearn | 36010 | 30 | — | 0490-tools-2.js |
| cardGraph | 36041 | 37 | — | 0490-tools-2.js |
| cardExample | 36082 | 18 | — | 0490-tools-2.js |
| cardSection | 36100 | 1 | — | 0490-tools-2.js |
| symLearned | 36117 | 1 | — | 0490-tools-2.js |
| symDictInto | 36118 | 25 | — | 0490-tools-2.js |
| symExample | 36147 | 7 | — | 0490-tools-2.js |
| symSlider | 36155 | 28 | — | 0490-tools-2.js |
| openSymCard | 36184 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36211 | 33 | — | 0490-tools-2.js |
| openCard | 36245 | 34 | — | 0490-tools-2.js |
| autoArgs | 36280 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36281 | 27 | — | 0490-tools-2.js |
| keyWhere | 36312 | 8 | — | 0490-tools-2.js |
| howShown | 36320 | 1 | — | 0490-tools-2.js |
| howGo | 36321 | 1 | — | 0490-tools-2.js |
| howRow | 36322 | 9 | — | 0490-tools-2.js |
| cardForLine | 36332 | 24 | — | 0490-tools-2.js |
| cardKeys | 36357 | 1 | — | 0490-tools-2.js |
| cardHow | 36362 | 7 | — | 0490-tools-2.js |
| lsE | 36370 | 1 | — | 0490-tools-2.js |
| lsS | 36371 | 1 | — | 0490-tools-2.js |
| ownText | 36373 | 1 | — | 0490-tools-2.js |
| lessonFill | 36384 | 10 | — | 0490-tools-2.js |
| prHow | 36396 | 1 | — | 0490-tools-2.js |
| unitSheet | 36399 | 10 | — | 0490-tools-2.js |
| newestLine | 36412 | 1 | — | 0490-tools-2.js |
| openToolId | 36413 | 1 | — | 0490-tools-2.js |
| open3dTry | 36414 | 7 | — | 0490-tools-2.js |
| needLine | 36421 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36422 | 36 | — | 0490-tools-2.js |
| openAppCard | 36458 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36477 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36482 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36490 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36502 | 8 | — | 0500-lists.js |
| openLists | 36510 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36534 | 2 | — | 0510-result-actions.js |
| copyActs | 36536 | 1 | — | 0510-result-actions.js |
| valueSheet | 36537 | 6 | — | 0510-result-actions.js |
| resultSheet | 36551 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36564 | 7 | — | 0510-result-actions.js |
| keepResult | 36579 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36589 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36765 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36973 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37015 | 1 | — | 0520-settings.js |
| updateChips | 37016 | 12 | — | 0520-settings.js |
| fitBar | 37036 | 6 | — | 0520-settings.js |
| fitEntry | 37061 | 27 | — | 0520-settings.js |
| fieldInSight | 37090 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37100 | 10 | — | 0520-settings.js |
| precisionOther | 37111 | 6 | — | 0520-settings.js |
| cycle | 37117 | 7 | — | 0520-settings.js |
| quickNow | 37128 | 1 | — | 0520-settings.js |
| quickSheet | 37129 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37151 | 6 | — | 0520-settings.js |
| saveSettings | 37162 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37180 | 5 | — | 0530-about.js |
| shareApp | 37186 | 6 | — | 0530-about.js |
| sendFeedback | 37194 | 9 | — | 0530-about.js |
| openAbout | 37203 | 53 | — | 0530-about.js |
| loadLicenses | 37257 | 10 | — | 0530-about.js |
| openLicenses | 37267 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37296 | 1 | — | 0540-pro.js |
| proPrompt | 37302 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37339 | 5 | — | 0540-pro.js |
| openTerms | 37347 | 1 | — | 0540-pro.js |
| cautionLine | 37353 | 4 | — | 0540-pro.js |
| joinSentences | 37358 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37363 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37375 | 1 | — | 0540-pro.js |
| PRO_LINE | 37377 | 24 | — | 0540-pro.js |
| PRO_INFO | 37402 | 32 | — | 0540-pro.js |
| proFeatures | 37438 | 7 | — | 0540-pro.js |
| proIco | 37468 | 6 | — | 0540-pro.js |
| freeFeatures | 37475 | 6 | — | 0540-pro.js |
| openPro | 37481 | 7 | — | 0540-pro.js |
| proStrip | 37492 | 18 | — | 0540-pro.js |
| fillPro | 37510 | 78 | — | 0540-pro.js |
| buyPro | 37588 | 4 | — | 0540-pro.js |
| restorePro | 37592 | 5 | — | 0540-pro.js |
| proChanged | 37598 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37614 | 30 | — | 0550-export.js |
| plainNumber | 37649 | 4 | — | 0550-export.js |
| clearHistImport | 37661 | 4 | histImport | 0550-export.js |
| importHistory | 37665 | 6 | histImport | 0550-export.js |
| csvContext | 37686 | 6 | — | 0550-export.js |
| readContext | 37692 | 13 | — | 0550-export.js |
| mapSnapshot | 37705 | 1 | — | 0550-export.js |
| fitFormOk | 37710 | 1 | — | 0550-export.js |
| histArith | 37711 | 1 | — | 0550-export.js |
| histValueOk | 37712 | 1 | — | 0550-export.js |
| saysExact | 37715 | 1 | — | 0550-export.js |
| keptValueOk | 37716 | 1 | — | 0550-export.js |
| histDec | 37724 | 1 | — | 0550-export.js |
| histKindCell | 37732 | 1 | — | 0550-export.js |
| histValueCell | 37740 | 1 | — | 0550-export.js |
| histSolFits | 37743 | 9 | — | 0550-export.js |
| histValueFits | 37755 | 21 | — | 0550-export.js |
| histToolFromFile | 37780 | 15 | — | 0550-export.js |
| exprForm | 37799 | 1 | — | 0550-export.js |
| histKeyExpr | 37800 | 1 | — | 0550-export.js |
| histFromComma | 37802 | 7 | — | 0550-export.js |
| histFromFile | 37813 | 6 | — | 0550-export.js |
| histExprFromFile | 37822 | 4 | — | 0550-export.js |
| histMinute | 37828 | 1 | — | 0550-export.js |
| histFileSame | 37841 | 23 | — | 0550-export.js |
| histAnswerKey | 37867 | 6 | — | 0550-export.js |
| histSameLine | 37876 | 2 | — | 0550-export.js |
| renumberRead | 37882 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37897 | 6 | — | 0550-export.js |
| parseHistoryFile | 37904 | 98 | — | 0550-export.js |
| histCsvKey | 38027 | 1 | — | 0550-export.js |
| readHistoryFile | 38036 | 85 | histPinned | 0550-export.js |
| historyFileText | 38125 | 1 | — | 0550-export.js |
| exportHistory | 38128 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38152 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38157 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38165 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38175 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38181 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38190 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38208 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38238 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38261 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38273 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38284 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38322 | 7 | — | 0570-back-pause.js |
| resetKeys | 38333 | 5 | — | 0570-back-pause.js |
| resetSheet | 38338 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38363 | 12 | — | 0570-back-pause.js |
| undoReady | 38377 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38381 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38383 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38386 | 7 | — | 0570-back-pause.js |
| resetAll | 38393 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38423 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38432 | 23 | — | 0570-back-pause.js |
| defsOf | 38455 | 1 | — | 0570-back-pause.js |
| namesGone | 38457 | 10 | — | 0570-back-pause.js |
| putBackLater | 38470 | 7 | — | 0570-back-pause.js |
| lostSheet | 38479 | 10 | — | 0570-back-pause.js |
| resetUndo | 38489 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38550 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38559 | 4 | — | 0570-back-pause.js |
| plainObj | 38563 | 1 | — | 0570-back-pause.js |
| keptInner | 38565 | 1 | — | 0570-back-pause.js |
| nameOk | 38567 | 1 | — | 0570-back-pause.js |
| textOk | 38568 | 1 | — | 0570-back-pause.js |
| defVarOk | 38569 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38570 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38573 | 2 | — | 0570-back-pause.js |
| backupValue | 38576 | 57 | — | 0570-back-pause.js |
| backupCheck | 38636 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38685 | 4 | — | 0570-back-pause.js |
| utf8Size | 38710 | 10 | — | 0570-back-pause.js |
| megabytes | 38720 | 1 | — | 0570-back-pause.js |
| groupedInt | 38721 | 1 | — | 0570-back-pause.js |
| backupOver | 38723 | 35 | — | 0570-back-pause.js |
| backupData | 38759 | 24 | — | 0570-back-pause.js |
| backupExport | 38783 | 31 | — | 0570-back-pause.js |
| backupSaved | 38815 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38829 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38847 | 13 | — | 0570-back-pause.js |
| backupArrived | 38861 | 7 | — | 0570-back-pause.js |
| backupSheet | 38869 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38899 | 1 | — | 0570-back-pause.js |
| defineEach | 38901 | 13 | — | 0570-back-pause.js |
| backupApply | 38914 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38965 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38966 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38999 | 3 | — | 0580-boot.js |
| activeSkin | 39002 | 1 | — | 0580-boot.js |
| skinFace | 39004 | 6 | — | 0580-boot.js |
| openSettingAt | 39011 | 8 | — | 0580-boot.js |
| openThemes | 39020 | 5 | — | 0580-boot.js |
| closeSkinTip | 39030 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39031 | 21 | skinTip | 0580-boot.js |
| tellBars | 39055 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39065 | 7 | — | 0580-boot.js |
| addKeyHint | 39073 | 4 | — | 0580-boot.js |
| syncKeyHints | 39077 | 6 | — | 0580-boot.js |
| fitKeyHints | 39085 | 13 | — | 0580-boot.js |
| applyTheme | 39099 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39130 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39155 | 19 | — | 0580-boot.js |
| chooseLanguage | 39177 | 5 | — | 0580-boot.js |
| langAutoLabel | 39183 | 5 | — | 0580-boot.js |
| langAutoNote | 39188 | 1 | — | 0580-boot.js |
| setLanguage | 39189 | 25 | — | 0580-boot.js |
| laterScript | 39242 | 21 | — | 0580-boot.js |
| holdTaps | 39264 | 8 | — | 0580-boot.js |
| boot | 39272 | 33 | — | 0580-boot.js |
| startupMark | 39310 | 8 | — | 0580-boot.js |
| startEngine | 39325 | 44 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39369 | 7 | — | 0580-boot.js |
