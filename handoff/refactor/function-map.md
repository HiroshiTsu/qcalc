# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,399、ページの関数の一番上の関数 1,806、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24804 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32982 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32000 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26224 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5786 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33905 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24548 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27679 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29803 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14874 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36762 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18256 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26894 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23633 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9760 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20939 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35053 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22626 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21711 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18479 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12278 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23425 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31593 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28108 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19043 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34748 | 146 | tools | 0480-tools-1.js |
| revShells | 17735 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17999 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5082 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15578 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12448 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1902 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2897 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1723 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11502 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1909 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2402 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28289 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8875 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2864 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28402 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31872 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1906 | 57 | 2 | keepLine, releaseKept |
| histSel | 1883 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1911 | 8 | 2 | liveCell, liveCellOff |
| page | 2193 | 8 | 2 | setPage, settingsChanged |
| sugData | 13616 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1885 | 5 | 2 | memAdd, memOp |
| backupTip | 38961 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1883 | 4 | 2 | closeNews, showNews |
| fromBand | 1912 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5708 | 4 | 2 | commit, commitWork |
| stopping | 5708 | 4 | 2 | commit, commitWork |
| ansLater | 579 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39026 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1883 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1911 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1982 | 2 | 2 | autoFold, foldKeys |
| refitT | 877 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 962 | 1 | 2 | openSettings, saveSettings |
| livePending | 1910 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3627 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5708 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12937 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13616 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37655 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38269 | 1 | 2 | fileSaved, saveText |
| S | 927 | 81 | 1 | openSettings |
| NF | 994 | 46 | 1 | applyNumFmt |
| commaMode | 994 | 30 | 1 | applyNumFmt |
| engineReady | 3627 | 11 | 1 | startEngine |
| ansNos | 1741 | 10 | 1 | setAnsNos |
| PRO | 1281 | 6 | 1 | proChanged |
| dualKeys | 2402 | 6 | 1 | applyDualKeys |
| keysFolded | 2446 | 6 | 1 | foldKeys |
| rpnKeys | 2357 | 5 | 1 | buildKeypad |
| histTouching | 1925 | 4 | 1 | histTouchEnd |
| digitsSeen | 29219 | 4 | 1 | digitsMark |
| histReveal | 1915 | 3 | 1 | revealHistLine |
| pinch | 2042 | 3 | 1 | bindPinch |
| engineName | 37167 | 3 | 1 | startEngine |
| ansFromPage | 589 | 2 | 1 | setAnsFromPage |
| liveRes | 1910 | 2 | 1 | showPreview |
| progEl | 2574 | 2 | 1 | progBand |
| rpnEl | 2774 | 2 | 1 | rpnPaint |
| previewTimer | 3627 | 2 | 1 | exprChanged |
| busyTimer | 5708 | 2 | 1 | commitWork |
| flashTimer | 6079 | 2 | 1 | flashRecorded |
| iRad | 15989 | 2 | 1 | computeCurveSolid |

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
| setAnsFromPage | 595 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 855 | 1 | — | 0040-settings.js |
| clampText | 856 | 1 | — | 0040-settings.js |
| textFactor | 857 | 1 | — | 0040-settings.js |
| textScale | 858 | 1 | — | 0040-settings.js |
| histScale | 859 | 1 | — | 0040-settings.js |
| wrapMode | 867 | 1 | — | 0040-settings.js |
| wrapChars | 868 | 1 | — | 0040-settings.js |
| applyWrap | 869 | 5 | — | 0040-settings.js |
| applyTextSize | 879 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 895 | 5 | refitT | 0040-settings.js |
| setTextFactor | 902 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 976 | 4 | — | 0050-number-format.js |
| localeFormat | 983 | 11 | — | 0050-number-format.js |
| groupLike | 1001 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1016 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1056 | 14 | — | 0050-number-format.js |
| isDigit | 1070 | 1 | — | 0050-number-format.js |
| ungroupDots | 1076 | 5 | — | 0050-number-format.js |
| unApart | 1084 | 1 | — | 0050-number-format.js |
| toInternal | 1085 | 12 | — | 0050-number-format.js |
| basedPoint | 1098 | 1 | — | 0050-number-format.js |
| toDisplay | 1103 | 1 | — | 0050-number-format.js |
| answerDisplay | 1105 | 1 | — | 0050-number-format.js |
| withSigns | 1106 | 7 | — | 0050-number-format.js |
| displayed | 1113 | 8 | — | 0050-number-format.js |
| mathSource | 1138 | 13 | — | 0050-number-format.js |
| commaMath | 1152 | 17 | — | 0050-number-format.js |
| decSign | 1170 | 1 | — | 0050-number-format.js |
| digitSpaces | 1182 | 27 | — | 0050-number-format.js |
| groupedRun | 1212 | 11 | — | 0050-number-format.js |
| barsProblem | 1226 | 5 | — | 0050-number-format.js |
| formatProblem | 1232 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1282 | 8 | — | 0060-pro.js |
| proOffered | 1290 | 1 | — | 0060-pro.js |
| hasPro | 1291 | 1 | — | 0060-pro.js |
| proGate | 1362 | 6 | — | 0060-pro.js |
| maxPrecision | 1368 | 1 | — | 0060-pro.js |
| try3dLeft | 1378 | 4 | — | 0060-pro.js |
| can3d | 1382 | 1 | — | 0060-pro.js |
| may3d | 1384 | 1 | — | 0060-pro.js |
| open3dOk | 1386 | 6 | — | 0060-pro.js |
| startTry3d | 1392 | 6 | — | 0060-pro.js |
| endTry3d | 1399 | 7 | — | 0060-pro.js |
| showTry3d | 1406 | 1 | — | 0060-pro.js |
| trycadLeft | 1411 | 1 | — | 0060-pro.js |
| trycadMark | 1415 | 1 | — | 0060-pro.js |
| trycadWasOn | 1416 | 1 | — | 0060-pro.js |
| cadOk | 1417 | 12 | — | 0060-pro.js |
| endTrycad | 1429 | 6 | — | 0060-pro.js |
| left3d | 1437 | 6 | — | 0060-pro.js |
| reviewApi | 1467 | 4 | — | 0060-pro.js |
| reviewRec | 1471 | 1 | — | 0060-pro.js |
| installTime | 1479 | 6 | — | 0060-pro.js |
| reviewWhy | 1486 | 22 | — | 0060-pro.js |
| reviewMoment | 1509 | 6 | — | 0060-pro.js |
| askReview | 1515 | 6 | — | 0060-pro.js |
| reviewNote | 1521 | 1 | — | 0060-pro.js |
| noteUse | 1527 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1532 | 9 | — | 0060-pro.js |
| reviewDone | 1542 | 7 | — | 0060-pro.js |
| decimalsOnly | 1556 | 1 | — | 0060-pro.js |
| withFraction | 1558 | 1 | — | 0060-pro.js |
| optsFor | 1559 | 4 | — | 0060-pro.js |
| addNotes | 1566 | 4 | — | 0060-pro.js |
| exactBeside | 1573 | 4 | — | 0060-pro.js |
| plainerForms | 1577 | 19 | — | 0060-pro.js |
| engineOpts | 1596 | 7 | — | 0060-pro.js |
| timeLimit | 1628 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1646 | 14 | — | 0070-history.js |
| histLineCheck | 1688 | 16 | — | 0070-history.js |
| validAnsNo | 1704 | 1 | — | 0070-history.js |
| histNoOf | 1722 | 1 | — | 0070-history.js |
| numberLines | 1725 | 6 | histNo | 0070-history.js |
| ansSkip | 1740 | 1 | — | 0070-history.js |
| setAnsNos | 1749 | 4 | ansNos | 0070-history.js |
| ansOf | 1755 | 13 | — | 0070-history.js |
| ansFollowHistory | 1770 | 9 | — | 0070-history.js |
| ansOfNow | 1780 | 7 | — | 0070-history.js |
| keepAsAns | 1789 | 15 | — | 0070-history.js |
| ansAgain | 1804 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1827 | 6 | — | 0070-history.js |
| ansNowAt | 1834 | 6 | — | 0070-history.js |
| toAsk | 1855 | 1 | — | 0070-history.js |
| askUses | 1856 | 16 | — | 0070-history.js |
| saveHistoryNow | 1873 | 1 | — | 0070-history.js |
| trimHistory | 1876 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1936 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1942 | 1 | — | 0080-elements-1.js |
| histUser | 1943 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1944 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1970 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1985 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1996 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2018 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2024 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2043 | 1 | — | 0080-elements-1.js |
| pinchApply | 2046 | 9 | — | 0080-elements-1.js |
| freezeLong | 2059 | 9 | — | 0080-elements-1.js |
| thawLong | 2068 | 1 | — | 0080-elements-1.js |
| bindPinch | 2069 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2179 | 1 | — | 0080-elements-1.js |
| makeKey | 2218 | 46 | — | 0080-elements-1.js |
| bindPress | 2267 | 25 | — | 0080-elements-1.js |
| openVarPop | 2295 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2307 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2313 | 1 | — | 0080-elements-1.js |
| symPage | 2317 | 23 | — | 0080-elements-1.js |
| symFields | 2341 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2358 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2404 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2427 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2428 | 12 | — | 0080-elements-1.js |
| foldKeys | 2447 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2463 | 35 | — | 0080-elements-1.js |
| setPage | 2498 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2511 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2524 | 9 | — | 0080-elements-1.js |
| progOn | 2544 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2545 | 4 | — | 0080-elements-1.js |
| progType | 2550 | 7 | — | 0080-elements-1.js |
| progInt | 2558 | 5 | — | 0080-elements-1.js |
| progParts | 2563 | 11 | — | 0080-elements-1.js |
| progBand | 2575 | 10 | progEl | 0080-elements-1.js |
| progSave | 2585 | 1 | — | 0080-elements-1.js |
| rpnClean | 2601 | 10 | — | 0080-elements-1.js |
| rpnItem | 2612 | 8 | — | 0080-elements-1.js |
| rpnLine | 2621 | 1 | — | 0080-elements-1.js |
| rpnFill | 2623 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2630 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2637 | 1 | — | 0080-elements-1.js |
| rpnSave | 2639 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2640 | 1 | — | 0080-elements-1.js |
| rpnKey | 2644 | 7 | — | 0080-elements-1.js |
| rpnArg | 2654 | 14 | — | 0080-elements-1.js |
| rpnWork | 2671 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2681 | 1 | — | 0080-elements-1.js |
| rpnTake | 2682 | 16 | — | 0080-elements-1.js |
| rpnOp | 2698 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2723 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2734 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2745 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2751 | 7 | — | 0080-elements-1.js |
| rpnShown | 2762 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2775 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2804 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2807 | 6 | — | 0080-elements-1.js |
| progRefresh | 2814 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2819 | 37 | — | 0080-elements-1.js |
| offerUndo | 2865 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2870 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2888 | 6 | — | 0080-elements-1.js |
| nfOpts | 2898 | 1 | — | 0080-elements-1.js |
| tgt | 2902 | 1 | — | 0080-elements-1.js |
| boxed | 2902 | 1 | — | 0080-elements-1.js |
| targetChanged | 2905 | 1 | — | 0080-elements-1.js |
| boxSelected | 2907 | 1 | — | 0080-elements-1.js |
| stepOver | 2909 | 1 | — | 0080-elements-1.js |
| insert | 2910 | 34 | — | 0080-elements-1.js |
| naturalKey | 2949 | 17 | — | 0080-elements-1.js |
| naturalMove | 2968 | 11 | — | 0080-elements-1.js |
| mlOn | 2987 | 1 | — | 0080-elements-1.js |
| mlSetup | 2998 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3029 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3031 | 1 | — | 0080-elements-1.js |
| mlFromField | 3035 | 22 | — | 0080-elements-1.js |
| mlPlain | 3057 | 5 | — | 0080-elements-1.js |
| mlChanged | 3064 | 9 | — | 0080-elements-1.js |
| mlText | 3073 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3074 | 2 | — | 0080-elements-1.js |
| mlWords | 3077 | 5 | — | 0080-elements-1.js |
| mlInsert | 3083 | 14 | — | 0080-elements-1.js |
| mlAction | 3098 | 8 | — | 0080-elements-1.js |
| action | 3106 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3196 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3315 | 14 | — | 0080-elements-1.js |
| autosize | 3329 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3351 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3358 | 15 | — | 0080-elements-1.js |
| revealX | 3373 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3396 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3431 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3432 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3468 | 1 | — | 0086-key-modes.js |
| kmParen | 3470 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3476 | 5 | — | 0086-key-modes.js |
| kmBuild | 3481 | 12 | — | 0086-key-modes.js |
| firstModes | 3494 | 5 | — | 0086-key-modes.js |
| kmTitle | 3499 | 1 | — | 0086-key-modes.js |
| kmChoose | 3500 | 5 | — | 0086-key-modes.js |
| kmSet | 3505 | 4 | — | 0086-key-modes.js |
| kmSync | 3510 | 23 | — | 0086-key-modes.js |
| kmLeave | 3534 | 1 | — | 0086-key-modes.js |
| focusExpr | 3535 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3549 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3568 | 9 | — | 0090-elements-2.js |
| givenExpr | 3584 | 33 | — | 0090-elements-2.js |
| normalizeField | 3617 | 7 | — | 0090-elements-2.js |
| noteField | 3634 | 9 | — | 0090-elements-2.js |
| stepField | 3643 | 13 | — | 0090-elements-2.js |
| syncTyping | 3658 | 1 | — | 0090-elements-2.js |
| exprChanged | 3659 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3680 | 1 | — | 0090-elements-2.js |
| asRead | 3681 | 1 | — | 0090-elements-2.js |
| treeProblem | 3683 | 23 | — | 0090-elements-2.js |
| isOpen | 3707 | 1 | — | 0090-elements-2.js |
| updateMathView | 3711 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3744 | 9 | — | 0090-elements-2.js |
| mathMarks | 3756 | 9 | — | 0090-elements-2.js |
| naturalSource | 3771 | 8 | — | 0090-elements-2.js |
| revealAt | 3779 | 10 | — | 0090-elements-2.js |
| revealIn | 3790 | 5 | — | 0090-elements-2.js |
| inputNotes | 3841 | 72 | — | 0090-elements-2.js |
| withNotes | 3915 | 10 | — | 0090-elements-2.js |
| previewFor | 3927 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3952 | 9 | — | 0090-elements-2.js |
| previewRefs | 3964 | 9 | — | 0090-elements-2.js |
| stopPreview | 3975 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3976 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4015 | 17 | — | 0090-elements-2.js |
| resultOf | 4034 | 1 | — | 0090-elements-2.js |
| shownText | 4035 | 6 | — | 0090-elements-2.js |
| displayResult | 4041 | 7 | — | 0090-elements-2.js |
| typedAgain | 4052 | 5 | — | 0090-elements-2.js |
| copyResultText | 4057 | 5 | — | 0090-elements-2.js |
| latexOf | 4065 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4099 | 20 | — | 0090-elements-2.js |
| ungroupText | 4121 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4127 | 4 | — | 0090-elements-2.js |
| resultText | 4131 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4142 | 40 | — | 0090-elements-2.js |
| supText | 4195 | 1 | — | 0090-elements-2.js |
| topApprox | 4197 | 13 | — | 0090-elements-2.js |
| answerWords | 4213 | 6 | — | 0090-elements-2.js |
| resultLines | 4220 | 7 | — | 0090-elements-2.js |
| hasUnits | 4228 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4236 | 7 | — | 0090-elements-2.js |
| numberNodes | 4246 | 41 | — | 0090-elements-2.js |
| plainInto | 4288 | 14 | — | 0090-elements-2.js |
| groupText | 4308 | 14 | — | 0090-elements-2.js |
| mathWords | 4326 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4390 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4421 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4458 | 7 | — | 0090-elements-2.js |
| showResult | 4465 | 20 | — | 0090-elements-2.js |
| showReply | 4485 | 1 | — | 0090-elements-2.js |
| fitLines | 4488 | 34 | — | 0090-elements-2.js |
| isMathWord | 4525 | 1 | — | 0090-elements-2.js |
| mathResult | 4528 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4739 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4740 | 6 | — | 0090-elements-2.js |
| argName | 4826 | 8 | — | 0090-elements-2.js |
| argNames | 4834 | 1 | — | 0090-elements-2.js |
| kindText | 4835 | 7 | — | 0090-elements-2.js |
| localMessage | 4844 | 16 | — | 0090-elements-2.js |
| sayable | 4868 | 1 | — | 0090-elements-2.js |
| POLE | 4869 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4870 | 1 | — | 0090-elements-2.js |
| typedCall | 4872 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4876 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4887 | 1 | — | 0100-giac-1.js |
| casKind | 4891 | 4 | — | 0100-giac-1.js |
| lateReply | 4895 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4897 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4910 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4911 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4921 | 7 | — | 0100-giac-1.js |
| casHint | 4929 | 13 | — | 0100-giac-1.js |
| casLoad | 4945 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4949 | 9 | — | 0100-giac-1.js |
| casFailText | 4960 | 1 | — | 0100-giac-1.js |
| casPlain | 4967 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4968 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4973 | 6 | — | 0100-giac-1.js |
| casChecks | 4982 | 1 | — | 0100-giac-1.js |
| casSame | 4983 | 1 | — | 0100-giac-1.js |
| casClose | 4983 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4984 | 1 | — | 0100-giac-1.js |
| casCheck | 4984 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4991 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5021 | 21 | — | 0100-giac-1.js |
| casAngled | 5047 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5053 | 16 | — | 0100-giac-1.js |
| casSigned | 5072 | 9 | — | 0100-giac-1.js |
| casTry | 5082 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5230 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5253 | 65 | — | 0100-giac-1.js |
| whyNone | 5319 | 6 | — | 0100-giac-1.js |
| topArgs | 5326 | 10 | — | 0100-giac-1.js |
| orderNote | 5338 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5341 | 1 | — | 0100-giac-1.js |
| engineForm | 5342 | 1 | — | 0100-giac-1.js |
| exactAgain | 5353 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5364 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5402 | 15 | — | 0100-giac-1.js |
| quantityName | 5417 | 1 | — | 0100-giac-1.js |
| dimText | 5419 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5431 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5441 | 11 | — | 0100-giac-1.js |
| targetOf | 5453 | 19 | — | 0100-giac-1.js |
| dimSum | 5473 | 1 | — | 0100-giac-1.js |
| powersOf | 5474 | 1 | — | 0100-giac-1.js |
| sourceOf | 5476 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5495 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5496 | 1 | — | 0100-giac-1.js |
| otherKind | 5497 | 1 | — | 0100-giac-1.js |
| nearKind | 5500 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5558 | 25 | — | 0100-giac-1.js |
| showPreview | 5591 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5603 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5604 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5605 | 39 | — | 0100-giac-1.js |
| inchHint | 5647 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5661 | 1 | — | 0100-giac-1.js |
| symbolNote | 5664 | 21 | — | 0100-giac-1.js |
| inNote | 5686 | 4 | — | 0100-giac-1.js |
| inchNote | 5690 | 10 | — | 0100-giac-1.js |
| cutMessage | 5701 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5723 | 1 | — | 0100-giac-1.js |
| fieldStep | 5724 | 1 | — | 0100-giac-1.js |
| later | 5725 | 1 | — | 0100-giac-1.js |
| waits | 5726 | 1 | — | 0100-giac-1.js |
| commit | 5747 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5766 | 5 | — | 0100-giac-1.js |
| unanswered | 5773 | 7 | — | 0100-giac-1.js |
| exactCame | 5783 | 3 | — | 0100-giac-1.js |
| commitWork | 5786 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6071 | 1 | — | 0100-giac-1.js |
| keptStale | 6072 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6076 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6080 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6090 | 12 | — | 0100-giac-1.js |
| keepLine | 6102 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6143 | 20 | — | 0100-giac-1.js |
| releaseKept | 6165 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6197 | 1 | — | 0100-giac-1.js |
| keptCut | 6204 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6255 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6280 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6313 | 16 | — | 0100-giac-1.js |
| definitionKept | 6331 | 23 | — | 0100-giac-1.js |
| definitionMade | 6354 | 11 | — | 0100-giac-1.js |
| setInput | 6365 | 12 | — | 0100-giac-1.js |
| hasAns | 6383 | 1 | — | 0110-giac-2.js |
| ansResolved | 6384 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6405 | 7 | — | 0110-giac-2.js |
| announce | 6437 | 7 | — | 0110-giac-2.js |
| formBoxes | 6470 | 1 | — | 0110-giac-2.js |
| cfRow | 6472 | 1 | — | 0110-giac-2.js |
| cfCol | 6473 | 1 | — | 0110-giac-2.js |
| cfOp | 6474 | 1 | — | 0110-giac-2.js |
| cfBig | 6475 | 1 | — | 0110-giac-2.js |
| cfT | 6476 | 1 | — | 0110-giac-2.js |
| cfLbl | 6477 | 1 | — | 0110-giac-2.js |
| textWidth | 6577 | 1 | — | 0110-giac-2.js |
| cfTeX | 6579 | 1 | — | 0110-giac-2.js |
| renderTeX | 6580 | 4 | — | 0110-giac-2.js |
| scanBox | 6588 | 11 | — | 0110-giac-2.js |
| boxText | 6600 | 5 | — | 0110-giac-2.js |
| asUnknown | 6608 | 5 | — | 0110-giac-2.js |
| formUnknown | 6616 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6618 | 9 | — | 0110-giac-2.js |
| formVar | 6628 | 5 | — | 0110-giac-2.js |
| formValue | 6633 | 10 | — | 0110-giac-2.js |
| eqNames | 6644 | 4 | — | 0110-giac-2.js |
| countEq | 6648 | 1 | — | 0110-giac-2.js |
| formProblems | 6650 | 36 | — | 0110-giac-2.js |
| formMissing | 6687 | 9 | — | 0110-giac-2.js |
| openForm | 6697 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6820 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6882 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6906 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6956 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6960 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6995 | 7 | — | 0110-giac-2.js |
| showCellPos | 7002 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7007 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7036 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7046 | 1 | — | 0110-giac-2.js |
| buildEquations | 7047 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7081 | 2 | — | 0110-giac-2.js |
| removeEquation | 7083 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7094 | 6 | — | 0110-giac-2.js |
| eqSide | 7101 | 5 | — | 0110-giac-2.js |
| solveExpr | 7106 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7120 | 4 | — | 0110-giac-2.js |
| closeForm | 7124 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7136 | 4 | — | 0110-giac-2.js |
| focusBox | 7143 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7152 | 11 | — | 0110-giac-2.js |
| formEnter | 7166 | 17 | — | 0110-giac-2.js |
| formChanged | 7183 | 68 | — | 0110-giac-2.js |
| revealResult | 7255 | 14 | — | 0110-giac-2.js |
| formInsert | 7270 | 17 | — | 0110-giac-2.js |
| formCalculate | 7287 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7320 | 8 | — | 0110-giac-2.js |
| formRestore | 7328 | 8 | — | 0110-giac-2.js |
| formRemember | 7337 | 19 | — | 0110-giac-2.js |
| keepDraft | 7359 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7364 | 5 | — | 0110-giac-2.js |
| formStep | 7370 | 14 | — | 0110-giac-2.js |
| formClear | 7384 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7395 | 23 | — | 0110-giac-2.js |
| matrixCells | 7419 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7429 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7442 | 8 | — | 0110-giac-2.js |
| tableIn | 7459 | 18 | — | 0110-giac-2.js |
| splitRow | 7477 | 1 | — | 0110-giac-2.js |
| pasteValue | 7493 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7501 | 10 | — | 0110-giac-2.js |
| pastedValues | 7512 | 7 | — | 0110-giac-2.js |
| pastedCells | 7520 | 8 | — | 0110-giac-2.js |
| pasteText | 7530 | 6 | — | 0110-giac-2.js |
| clipApi | 7539 | 1 | — | 0110-giac-2.js |
| clipShow | 7542 | 4 | — | 0110-giac-2.js |
| clipLook | 7546 | 8 | — | 0110-giac-2.js |
| clipPaste | 7554 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7567 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7636 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7645 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7674 | 27 | — | 0110-giac-2.js |
| parseBlock | 7702 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7716 | 21 | — | 0110-giac-2.js |
| formPaste | 7737 | 28 | — | 0110-giac-2.js |
| splitTop | 7767 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7778 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7821 | 9 | — | 0110-giac-2.js |
| hasX | 7836 | 1 | — | 0110-giac-2.js |
| r6 | 7837 | 1 | — | 0110-giac-2.js |
| eqVars | 7838 | 4 | — | 0110-giac-2.js |
| formGraphable | 7842 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7862 | 12 | — | 0110-giac-2.js |
| around | 7874 | 1 | — | 0110-giac-2.js |
| pairText | 7876 | 1 | — | 0110-giac-2.js |
| formGraph | 7877 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7961 | 11 | — | 0120-giac-3.js |
| plotSystem | 7973 | 15 | — | 0120-giac-3.js |
| matrixRows | 7999 | 15 | — | 0120-giac-3.js |
| graphRoute | 8014 | 39 | — | 0120-giac-3.js |
| graphOf | 8053 | 23 | — | 0120-giac-3.js |
| graphLabel | 8077 | 2 | — | 0120-giac-3.js |
| plottable | 8084 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8093 | 1 | — | 0120-giac-3.js |
| beforeClose | 8095 | 4 | — | 0120-giac-3.js |
| selectBox | 8101 | 17 | — | 0120-giac-3.js |
| firstPart | 8120 | 1 | — | 0120-giac-3.js |
| referenceParts | 8134 | 1 | — | 0120-giac-3.js |
| referenceText | 8135 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8136 | 1 | — | 0120-giac-3.js |
| lineRefs | 8138 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8139 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8166 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8188 | 1 | — | 0120-giac-3.js |
| asValue | 8191 | 1 | — | 0120-giac-3.js |
| refsPut | 8193 | 23 | — | 0120-giac-3.js |
| putAns | 8222 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8233 | 1 | — | 0120-giac-3.js |
| isOwnName | 8244 | 1 | — | 0120-giac-3.js |
| ansApart | 8245 | 1 | — | 0120-giac-3.js |
| ansFixed | 8246 | 12 | — | 0120-giac-3.js |
| ansNot | 8258 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8272 | 1 | — | 0120-giac-3.js |
| hasConstant | 8305 | 4 | — | 0120-giac-3.js |
| rowValue | 8310 | 9 | — | 0120-giac-3.js |
| wrapValue | 8324 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8327 | 7 | — | 0120-giac-3.js |
| roundHowText | 8335 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8341 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8347 | 1 | — | 0120-giac-3.js |
| sureZeros | 8352 | 5 | — | 0120-giac-3.js |
| farFrom | 8358 | 8 | — | 0120-giac-3.js |
| halfUlp | 8367 | 1 | — | 0120-giac-3.js |
| keptValue | 8375 | 11 | — | 0120-giac-3.js |
| applyUnc | 8388 | 1 | — | 0120-giac-3.js |
| settlePM | 8393 | 1 | — | 0120-giac-3.js |
| settleUnc | 8398 | 24 | — | 0120-giac-3.js |
| pmRight | 8439 | 1 | — | 0120-giac-3.js |
| lossKind | 8440 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8455 | 1 | — | 0120-giac-3.js |
| lossFound | 8459 | 18 | — | 0120-giac-3.js |
| settleLoss | 8479 | 35 | — | 0120-giac-3.js |
| lossPreview | 8516 | 6 | — | 0120-giac-3.js |
| decParts | 8524 | 1 | — | 0120-giac-3.js |
| sigDigits | 8526 | 1 | — | 0120-giac-3.js |
| roundSig | 8528 | 1 | — | 0120-giac-3.js |
| decAgree | 8530 | 1 | — | 0120-giac-3.js |
| curPrecision | 8532 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8536 | 1 | — | 0120-giac-3.js |
| ansBack | 8552 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8570 | 1 | — | 0120-giac-3.js |
| bigGet | 8576 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8579 | 1 | — | 0120-giac-3.js |
| bigTried | 8580 | 1 | — | 0120-giac-3.js |
| hpGet | 8581 | 1 | — | 0120-giac-3.js |
| selUnc | 8585 | 5 | — | 0120-giac-3.js |
| lineUsable | 8591 | 1 | — | 0120-giac-3.js |
| refApprox | 8593 | 7 | — | 0120-giac-3.js |
| refineRefs | 8604 | 36 | — | 0120-giac-3.js |
| askExact | 8650 | 8 | — | 0120-giac-3.js |
| askValue | 8658 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8674 | 23 | — | 0120-giac-3.js |
| knowSure | 8699 | 26 | — | 0120-giac-3.js |
| sureRefs | 8726 | 6 | — | 0120-giac-3.js |
| lineAgain | 8737 | 1 | — | 0120-giac-3.js |
| ungrouped | 8738 | 1 | — | 0120-giac-3.js |
| bigExact | 8739 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8780 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8792 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8798 | 4 | — | 0120-giac-3.js |
| insertResult | 8803 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8842 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8851 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8853 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8859 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8860 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8868 | 1 | — | 0120-giac-3.js |
| renderHistory | 8876 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8915 | 4 | — | 0120-giac-3.js |
| drawOlder | 8919 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8934 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8938 | 12 | — | 0120-giac-3.js |
| historyItem | 8951 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9014 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9040 | 16 | — | 0120-giac-3.js |
| oneItems | 9063 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9064 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9065 | 11 | — | 0120-giac-3.js |
| oneLines | 9076 | 14 | — | 0120-giac-3.js |
| edgeFade | 9092 | 6 | — | 0120-giac-3.js |
| fadeSel | 9102 | 1 | — | 0120-giac-3.js |
| fadesIn | 9103 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9116 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9128 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9159 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9211 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9212 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9220 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9255 | 1 | — | 0120-giac-3.js |
| historyMenu | 9256 | 93 | — | 0120-giac-3.js |
| functionOfX | 9352 | 8 | — | 0120-giac-3.js |
| outerParens | 9361 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9380 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9439 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9449 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9459 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9472 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9477 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9489 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9491 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9504 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9507 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9527 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9533 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9534 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9541 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9571 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9572 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9576 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9594 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9712 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9760 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9951 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10013 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10048 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10069 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11183 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11197 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11200 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11206 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11207 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11224 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11228 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11229 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11241 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11251 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11313 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11353 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11486 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11528 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11535 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11536 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11548 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11549 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11550 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11551 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11557 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11583 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11597 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11604 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11620 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11689 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11731 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11740 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11749 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11758 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11768 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11784 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11792 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11798 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11814 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11819 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11831 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11832 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11834 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11837 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11843 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11856 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11857 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11859 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11866 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11887 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11898 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11903 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11924 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11934 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11944 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11951 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11959 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11960 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12009 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12013 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12023 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12072 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12090 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12091 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12092 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12093 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12096 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12101 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12108 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12111 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12124 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12126 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12137 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12145 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12173 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12175 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12189 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12205 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12239 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12253 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12260 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12261 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12273 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12278 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12440 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12450 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12468 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12477 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12498 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12504 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12525 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12531 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12541 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12556 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12588 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12593 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12632 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12662 | 4 | — | 0150-a-line-of-the.js |
| layers | 12666 | 17 | — | 0150-a-line-of-the.js |
| panel | 12685 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12730 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12805 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12813 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12830 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12881 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12911 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12938 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12943 | 14 | — | 0160-examples.js |
| runStarter | 12957 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12967 | 1 | — | 0160-examples.js |
| useExample | 13109 | 4 | — | 0160-examples.js |
| openExamples | 13113 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13149 | 8 | — | 0170-catalogs.js |
| readCatalog | 13164 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13230 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13238 | 7 | — | 0170-catalogs.js |
| catName | 13286 | 1 | — | 0170-catalogs.js |
| openCatalog | 13456 | 67 | — | 0170-catalogs.js |
| localName | 13528 | 8 | — | 0170-catalogs.js |
| catalogRow | 13536 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13576 | 6 | — | 0170-catalogs.js |
| argSep | 13584 | 1 | — | 0170-catalogs.js |
| syntaxText | 13585 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13596 | 4 | — | 0170-catalogs.js |
| useItem | 13600 | 5 | — | 0170-catalogs.js |
| unitText | 13643 | 5 | — | 0170-catalogs.js |
| loadSugData | 13648 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13655 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13683 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13699 | 15 | — | 0170-catalogs.js |
| unitsIn | 13716 | 14 | — | 0170-catalogs.js |
| unitNote | 13730 | 1 | — | 0170-catalogs.js |
| conversionChips | 13768 | 13 | — | 0170-catalogs.js |
| nameChips | 13783 | 40 | — | 0170-catalogs.js |
| unitCategory | 13824 | 4 | — | 0170-catalogs.js |
| showSuggest | 13828 | 11 | — | 0170-catalogs.js |
| applySuggest | 13840 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13867 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13909 | 62 | — | 0170-catalogs.js |
| argContext | 13977 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13995 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14032 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14064 | 1 | — | 0180-plot.js |
| topParts | 14066 | 12 | — | 0180-plot.js |
| topEquals | 14079 | 9 | — | 0180-plot.js |
| polarText | 14089 | 1 | — | 0180-plot.js |
| lineItems | 14091 | 28 | — | 0180-plot.js |
| equal2dKey | 14123 | 1 | — | 0180-plot.js |
| equal2dFor | 14124 | 9 | — | 0180-plot.js |
| plotItems | 14133 | 7 | — | 0180-plot.js |
| itemDefines | 14143 | 1 | — | 0180-plot.js |
| boxKind | 14158 | 1 | — | 0180-plot.js |
| tRange | 14160 | 1 | — | 0180-plot.js |
| sampleCurve | 14162 | 28 | — | 0180-plot.js |
| marchCells | 14192 | 48 | — | 0180-plot.js |
| gridAxis | 14240 | 1 | — | 0180-plot.js |
| computeImplicit | 14242 | 50 | — | 0180-plot.js |
| implicitWindow | 14293 | 8 | — | 0180-plot.js |
| shownExpr | 14304 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14316 | 1 | — | 0190-sliders.js |
| fkLetters | 14319 | 4 | — | 0190-sliders.js |
| sliderLetters | 14323 | 10 | — | 0190-sliders.js |
| withSliders | 14334 | 4 | — | 0190-sliders.js |
| sliderOf | 14341 | 9 | — | 0190-sliders.js |
| sliderSet | 14350 | 5 | — | 0190-sliders.js |
| sliderValues | 14355 | 5 | — | 0190-sliders.js |
| sliderShown | 14360 | 1 | — | 0190-sliders.js |
| sliderBox | 14363 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14491 | 22 | — | 0190-sliders.js |
| sliderGif | 14515 | 39 | — | 0190-sliders.js |
| frameWithBand | 14555 | 12 | — | 0190-sliders.js |
| closedCurve | 14569 | 6 | — | 0190-sliders.js |
| selfCrossings | 14581 | 35 | — | 0190-sliders.js |
| crossesItself | 14616 | 40 | — | 0190-sliders.js |
| polarCover | 14665 | 42 | — | 0190-sliders.js |
| overlapShare | 14707 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14747 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14778 | 1 | — | 0190-sliders.js |
| curveValue | 14779 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14800 | 23 | — | 0190-sliders.js |
| computeCurves | 14823 | 12 | — | 0190-sliders.js |
| curvesBox | 14836 | 8 | — | 0190-sliders.js |
| drawCurves | 14844 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14864 | 10 | — | 0190-sliders.js |
| openPlot | 14874 | 213 | — | 0190-sliders.js |
| openPlotWith | 15095 | 30 | — | 0190-sliders.js |
| askEngine | 15130 | 4 | — | 0190-sliders.js |
| askNumber | 15139 | 4 | — | 0190-sliders.js |
| askText | 15145 | 1 | — | 0190-sliders.js |
| withoutC | 15149 | 8 | — | 0190-sliders.js |
| applyPending | 15158 | 45 | — | 0190-sliders.js |
| compute | 15203 | 98 | — | 0190-sliders.js |
| autoView | 15301 | 50 | — | 0190-sliders.js |
| ctlRoom | 15352 | 4 | — | 0190-sliders.js |
| withoutRoom | 15357 | 5 | — | 0190-sliders.js |
| gifRoom | 15363 | 5 | — | 0190-sliders.js |
| niceStep | 15368 | 6 | — | 0190-sliders.js |
| fmt | 15375 | 7 | — | 0190-sliders.js |
| gridValues | 15384 | 8 | — | 0190-sliders.js |
| viewOk | 15393 | 4 | — | 0190-sliders.js |
| draw | 15397 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15508 | 27 | — | 0190-sliders.js |
| shortValue | 15537 | 10 | — | 0190-sliders.js |
| zoom | 15547 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15578 | 134 | — | 0190-sliders.js |
| showPoint | 15712 | 22 | — | 0190-sliders.js |
| setItems | 15735 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15767 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15815 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15816 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15821 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15837 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15841 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15842 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15857 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15886 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15900 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15925 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15987 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15992 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15993 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15995 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15999 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16011 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16025 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16031 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16040 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16066 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16084 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16108 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16120 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16129 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16132 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16134 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16142 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16162 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16185 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16193 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16195 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16209 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16235 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16237 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16243 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16265 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16267 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16287 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16310 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16316 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16323 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16345 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16376 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16382 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16392 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16424 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16444 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16446 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16456 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16474 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16482 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16489 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16506 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16518 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16531 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16533 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16538 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16544 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16545 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16547 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16548 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16555 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16565 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16573 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16625 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16646 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16651 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16659 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16674 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16706 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16775 | 65 | — | 0230-area.js |
| syncAreaBox | 16841 | 8 | — | 0230-area.js |
| setAreaOpen | 16851 | 11 | — | 0230-area.js |
| revToggled | 16864 | 11 | — | 0230-area.js |
| revFailed | 16883 | 6 | — | 0230-area.js |
| revLit | 16889 | 1 | — | 0230-area.js |
| revTo3d | 16890 | 25 | — | 0230-area.js |
| revHint | 16917 | 13 | — | 0230-area.js |
| revReady | 16932 | 7 | — | 0230-area.js |
| buildShapes | 16943 | 27 | — | 0230-area.js |
| buildShapes2d | 16970 | 1 | — | 0230-area.js |
| drawShape2d | 16973 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16985 | 23 | — | 0230-area.js |
| areaG | 17008 | 1 | — | 0230-area.js |
| areaTyped | 17012 | 1 | — | 0230-area.js |
| areaPairChanged | 17013 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17085 | 16 | — | 0230-area.js |
| findCrossings | 17105 | 44 | — | 0230-area.js |
| crossingsOver | 17152 | 12 | — | 0230-area.js |
| short | 17165 | 1 | — | 0230-area.js |
| splitRoots | 17167 | 8 | — | 0230-area.js |
| computeArea | 17178 | 12 | — | 0230-area.js |
| areaNotDrawn | 17191 | 10 | — | 0230-area.js |
| areaKey | 17202 | 4 | — | 0230-area.js |
| showAreaMode | 17206 | 7 | — | 0230-area.js |
| setAreaMode | 17213 | 11 | — | 0230-area.js |
| revealArea | 17225 | 9 | — | 0230-area.js |
| computeAreaOnly | 17235 | 95 | — | 0230-area.js |
| seriesY | 17332 | 11 | — | 0230-area.js |
| drawArea | 17343 | 88 | — | 0230-area.js |
| fmtK | 17432 | 5 | — | 0230-area.js |
| revState | 17438 | 4 | — | 0230-area.js |
| revUndoable | 17442 | 12 | — | 0230-area.js |
| revRestore | 17454 | 7 | — | 0230-area.js |
| revOpen | 17462 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17481 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17482 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17484 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17489 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17501 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17504 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17517 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17532 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17581 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17588 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17595 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17606 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17629 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17650 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17664 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17674 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17678 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17733 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17735 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17881 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17908 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17999 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18145 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18177 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18190 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18206 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18207 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18209 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18221 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18234 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18241 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18245 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18256 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18462 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18479 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18645 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18663 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18666 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18690 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18710 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18717 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18742 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18755 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18821 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18934 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18969 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18982 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19012 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19034 | 1 | — | 0260-volume.js |
| shapeTo3d | 19036 | 7 | — | 0260-volume.js |
| buildVolume3d | 19043 | 146 | — | 0260-volume.js |
| volumeAuto | 19191 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19203 | 7 | — | 0260-volume.js |
| drawSphere | 19212 | 26 | — | 0260-volume.js |
| clearVolume | 19239 | 8 | — | 0260-volume.js |
| setVolumeShade | 19249 | 15 | — | 0260-volume.js |
| solidNow | 19272 | 7 | — | 0260-volume.js |
| showSolidValues | 19279 | 17 | — | 0260-volume.js |
| solidRefresh | 19297 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19302 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19309 | 30 | — | 0260-volume.js |
| volumeSetup | 19340 | 10 | — | 0260-volume.js |
| realRegion | 19360 | 10 | — | 0260-volume.js |
| findRealRegion | 19370 | 58 | — | 0260-volume.js |
| signChanges | 19429 | 9 | — | 0260-volume.js |
| polar | 19438 | 1 | — | 0260-volume.js |
| regionExpr | 19441 | 6 | — | 0260-volume.js |
| regionNumeric | 19449 | 10 | — | 0260-volume.js |
| regionDigits | 19460 | 1 | — | 0260-volume.js |
| regionExact | 19466 | 1 | — | 0260-volume.js |
| regionIntegral | 19469 | 8 | — | 0260-volume.js |
| aboutValue | 19478 | 1 | — | 0260-volume.js |
| computeVolume | 19481 | 32 | — | 0260-volume.js |
| encOffer | 19516 | 9 | — | 0260-volume.js |
| computeSurface | 19527 | 71 | — | 0260-volume.js |
| encD | 19621 | 1 | — | 0260-volume.js |
| encGrid | 19623 | 5 | — | 0260-volume.js |
| encParts | 19629 | 22 | — | 0260-volume.js |
| encEdge | 19653 | 14 | — | 0260-volume.js |
| nearSimples | 19668 | 12 | — | 0260-volume.js |
| nearSimple | 19680 | 1 | — | 0260-volume.js |
| shiftSq | 19682 | 1 | — | 0260-volume.js |
| encValues | 19684 | 1 | — | 0260-volume.js |
| encRound | 19686 | 39 | — | 0260-volume.js |
| encRect | 19727 | 33 | — | 0260-volume.js |
| encSum | 19762 | 28 | — | 0260-volume.js |
| encNumeric | 19792 | 6 | — | 0260-volume.js |
| encText | 19799 | 12 | — | 0260-volume.js |
| encExpr | 19813 | 13 | — | 0260-volume.js |
| encIntegral | 19828 | 20 | — | 0260-volume.js |
| encRegion | 19851 | 34 | — | 0260-volume.js |
| computeEnclosed | 19886 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19976 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19977 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19990 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20002 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20023 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20025 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20125 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20198 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20215 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20215 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20217 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20225 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20240 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20248 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20254 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20289 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20299 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20311 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20395 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20401 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20410 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20489 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20491 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20500 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20525 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20556 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20622 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20642 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20655 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20666 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20667 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20673 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20731 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20732 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20732 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20733 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20734 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20735 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20736 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20773 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20787 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20788 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20794 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20818 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20827 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20862 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20869 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20872 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20879 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20897 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20904 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20932 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20938 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20939 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21129 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21142 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21192 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21200 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21216 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21250 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21268 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21269 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21276 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21282 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21294 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21299 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21314 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21333 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21354 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21404 | 10 | — | 0290-3d-plot-1.js |
| labText | 21415 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21418 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21419 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21430 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21445 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21450 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21469 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21484 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21513 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21515 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21517 | 1 | — | 0290-3d-plot-1.js |
| digits | 21519 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21529 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21533 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21540 | 29 | — | 0290-3d-plot-1.js |
| digText | 21570 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21579 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21581 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21583 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21587 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21599 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21679 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21688 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21704 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21711 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21884 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21911 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21940 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21961 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21973 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21986 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21999 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22057 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22060 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22089 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22167 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22198 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22239 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22284 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22291 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22297 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22306 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22311 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22317 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22318 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22319 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22323 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22324 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22325 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22333 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22385 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22409 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22466 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22496 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22529 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22553 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22560 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22619 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22626 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22837 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22856 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22899 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22902 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22903 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22905 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22909 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22915 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23030 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23079 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23099 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23234 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23247 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23304 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23425 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23590 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23633 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23834 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23855 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23857 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23868 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23887 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23918 | 1 | — | 0310-3d-plot-3.js |
| pp | 23920 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23923 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23930 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23940 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23947 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23985 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24025 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24033 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24040 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24070 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24072 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24079 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24096 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24110 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24185 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24300 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24370 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24399 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24452 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24477 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24536 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24548 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24800 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24804 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25591 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25604 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25625 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25656 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25876 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25877 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25879 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25888 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25889 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25891 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25894 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25895 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25901 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25912 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25913 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25926 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25959 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25973 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25993 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26016 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26040 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26060 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26077 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26082 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26088 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26102 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26103 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26120 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26146 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26160 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26184 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26197 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26224 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26768 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26774 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26778 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26779 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26780 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26786 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26805 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26863 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26867 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26873 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26881 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26894 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27099 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27156 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27159 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27162 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27163 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27164 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27190 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27197 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27209 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27218 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27238 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27261 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27267 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27271 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27290 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27328 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27372 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27406 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27408 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27409 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27415 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27417 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27429 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27442 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27454 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27465 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27484 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27497 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27519 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27526 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27538 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27543 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27588 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27616 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27631 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27679 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27927 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27952 | 14 | — | 0380-user-definitions.js |
| noteNames | 27967 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27986 | 8 | — | 0380-user-definitions.js |
| noArgument | 27995 | 1 | — | 0380-user-definitions.js |
| savedForm | 27997 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28002 | 30 | — | 0380-user-definitions.js |
| renameDef | 28036 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28047 | 5 | — | 0380-user-definitions.js |
| defsNow | 28085 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28091 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28107 | 1 | — | 0380-user-definitions.js |
| openDefs | 28108 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28263 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28271 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28290 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28318 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28328 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28329 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28338 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28349 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28359 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28403 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28424 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28436 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28449 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28462 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28463 | 28 | — | 0400-history-search-selection.js |
| selKey | 28496 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28497 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28521 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28546 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28554 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28583 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28590 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28604 | 15 | — | 0400-history-search-selection.js |
| selMore | 28619 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28692 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28697 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28709 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28710 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28726 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28735 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28765 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28779 | 7 | — | 0410-memory-keys.js |
| showMemory | 28786 | 11 | — | 0410-memory-keys.js |
| memOp | 28803 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28822 | 1 | — | 0410-memory-keys.js |
| memRecall | 28831 | 3 | — | 0410-memory-keys.js |
| memAdd | 28836 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28906 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28920 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28937 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28942 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28959 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28969 | 5 | — | 0420-what-is-new.js |
| CARDS | 28976 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28984 | 5 | — | 0420-what-is-new.js |
| closeNews | 28991 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28992 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29036 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29059 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29060 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29063 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29074 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29076 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29104 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29110 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29118 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29123 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29132 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29182 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29184 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29200 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29210 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29220 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29228 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29230 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29251 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29273 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29291 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29300 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29317 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29320 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29326 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29335 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29345 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29356 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29381 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29385 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29392 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29413 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29414 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29428 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29434 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29440 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29455 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29559 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29566 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29594 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29600 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29609 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29616 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29623 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29629 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29634 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29639 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29640 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29641 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29650 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29655 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29666 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29673 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29697 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29700 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29717 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29748 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29758 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29763 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29766 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29769 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29773 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29784 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29803 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30025 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30042 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30044 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30052 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30056 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30063 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30072 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30079 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30086 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30109 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30110 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30114 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30126 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30140 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30202 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30235 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30322 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30335 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30372 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30374 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30376 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30379 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30386 | 1 | — | 0440-everyday-calculations.js |
| grown | 30389 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30391 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30470 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30472 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30511 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30518 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30520 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30521 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30523 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30523 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30525 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30527 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30530 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30534 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30534 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30536 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30537 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30538 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30540 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30542 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30555 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30559 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30560 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30564 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30623 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30633 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30643 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30741 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30815 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30864 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30941 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30985 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30995 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31055 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31062 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31064 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31084 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31085 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31086 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31088 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31091 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31092 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31138 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31153 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31157 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31163 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31169 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31216 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31232 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31234 | 5 | — | 0460-statistics-1.js |
| statNum | 31240 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31255 | 5 | — | 0460-statistics-1.js |
| statVal | 31264 | 4 | — | 0460-statistics-1.js |
| statPlain | 31276 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31287 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31299 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31311 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31324 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31331 | 4 | — | 0460-statistics-1.js |
| statMedian | 31341 | 1 | — | 0460-statistics-1.js |
| statSum | 31345 | 5 | — | 0460-statistics-1.js |
| statOne | 31351 | 17 | — | 0460-statistics-1.js |
| allSame | 31371 | 1 | — | 0460-statistics-1.js |
| statLine | 31374 | 17 | — | 0460-statistics-1.js |
| statR2 | 31393 | 10 | — | 0460-statistics-1.js |
| statModels | 31404 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31521 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31535 | 1 | — | 0460-statistics-1.js |
| notePut | 31536 | 1 | — | 0460-statistics-1.js |
| noteSum | 31537 | 1 | — | 0460-statistics-1.js |
| cellPut | 31540 | 1 | — | 0460-statistics-1.js |
| cellSum | 31541 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31542 | 21 | — | 0460-statistics-1.js |
| slipKey | 31591 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31593 | 155 | — | 0460-statistics-1.js |
| importDecode | 31765 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31783 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31804 | 7 | — | 0460-statistics-1.js |
| importParse | 31812 | 33 | — | 0460-statistics-1.js |
| importFailText | 31845 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31859 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31874 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31950 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31974 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31980 | 2 | — | 0460-statistics-1.js |
| noteWord | 31984 | 1 | — | 0460-statistics-1.js |
| noteUses | 31986 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32000 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32690 | 9 | — | 0470-statistics-2.js |
| DISTS | 32700 | 7 | — | 0470-statistics-2.js |
| distCheck | 32709 | 7 | — | 0470-statistics-2.js |
| distPdf | 32717 | 14 | — | 0470-statistics-2.js |
| distMoments | 32752 | 7 | — | 0470-statistics-2.js |
| distRange | 32759 | 8 | — | 0470-statistics-2.js |
| distExpr | 32773 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32788 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32808 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32851 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32879 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32895 | 8 | — | 0470-statistics-2.js |
| tickNum | 32903 | 1 | — | 0470-statistics-2.js |
| binStep | 32907 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32918 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32920 | 1 | — | 0470-statistics-2.js |
| statsNow | 32926 | 1 | — | 0470-statistics-2.js |
| statsWith | 32933 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32945 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32968 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32982 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33736 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33742 | 5 | — | 0470-statistics-2.js |
| unitKind | 33760 | 1 | — | 0470-statistics-2.js |
| convUnits | 33763 | 1 | — | 0470-statistics-2.js |
| unitShort | 33765 | 1 | — | 0470-statistics-2.js |
| unitName | 33767 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33769 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33770 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33772 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33774 | 4 | — | 0470-statistics-2.js |
| plainText | 33784 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33786 | 6 | — | 0470-statistics-2.js |
| currencySign | 33793 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33800 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33806 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33808 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33811 | 1 | — | 0470-statistics-2.js |
| unitParts | 33813 | 13 | — | 0470-statistics-2.js |
| unitWords | 33827 | 1 | — | 0470-statistics-2.js |
| unitFind | 33829 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33851 | 33 | — | 0470-statistics-2.js |
| openConverter | 33886 | 5 | — | 0470-statistics-2.js |
| convertPane | 33898 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33905 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34367 | 6 | — | 0480-tools-1.js |
| toolTexts | 34378 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34391 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34400 | 4 | — | 0480-tools-1.js |
| toolMoment | 34409 | 1 | — | 0480-tools-1.js |
| toolCopy | 34410 | 1 | — | 0480-tools-1.js |
| toolKeep | 34411 | 1 | — | 0480-tools-1.js |
| toolMemo | 34413 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34414 | 1 | — | 0480-tools-1.js |
| itApi | 34415 | 8 | — | 0480-tools-1.js |
| loadCAD | 34424 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34430 | 4 | — | 0480-tools-1.js |
| cadApi | 34434 | 12 | — | 0480-tools-1.js |
| openCAD | 34446 | 4 | — | 0480-tools-1.js |
| pickCad | 34452 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34477 | 8 | — | 0480-tools-1.js |
| cadArrived | 34485 | 26 | — | 0480-tools-1.js |
| loadAR | 34512 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34515 | 4 | — | 0480-tools-1.js |
| arApi | 34521 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34528 | 3 | — | 0480-tools-1.js |
| loadTech | 34534 | 4 | — | 0480-tools-1.js |
| jsonOf | 34538 | 1 | — | 0480-tools-1.js |
| techApi | 34539 | 23 | — | 0480-tools-1.js |
| openTech | 34562 | 3 | — | 0480-tools-1.js |
| openToolLine | 34566 | 1 | — | 0480-tools-1.js |
| itKindOf | 34571 | 17 | — | 0480-tools-1.js |
| itWork | 34588 | 4 | — | 0480-tools-1.js |
| itPreview | 34593 | 8 | — | 0480-tools-1.js |
| itCommit | 34602 | 13 | — | 0480-tools-1.js |
| updateItBand | 34618 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34634 | 3 | — | 0480-tools-1.js |
| useTool | 34637 | 11 | — | 0480-tools-1.js |
| toolRow | 34648 | 5 | — | 0480-tools-1.js |
| openTools | 34653 | 58 | — | 0480-tools-1.js |
| PH_CATS | 34720 | 2 | — | 0480-tools-1.js |
| PV | 34723 | 23 | — | 0480-tools-1.js |
| PHYS | 34748 | 146 | — | 0480-tools-1.js |
| typedSig | 34896 | 8 | — | 0480-tools-1.js |
| sigRound | 34908 | 17 | — | 0480-tools-1.js |
| unitShow | 34926 | 1 | — | 0480-tools-1.js |
| supNum | 34927 | 1 | — | 0480-tools-1.js |
| unitDim | 34930 | 8 | — | 0480-tools-1.js |
| closedExpr | 34941 | 1 | — | 0480-tools-1.js |
| physValue | 34942 | 16 | — | 0480-tools-1.js |
| physParse | 34959 | 6 | — | 0480-tools-1.js |
| physAsk | 34978 | 1 | — | 0480-tools-1.js |
| physGate | 34980 | 21 | — | 0480-tools-1.js |
| physSolve | 35001 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35053 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35250 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35251 | 1 | — | 0480-tools-1.js |
| prRng | 35254 | 5 | — | 0480-tools-1.js |
| prGcd | 35259 | 1 | — | 0480-tools-1.js |
| prQ | 35260 | 1 | — | 0480-tools-1.js |
| prQtext | 35261 | 1 | — | 0480-tools-1.js |
| prPoly | 35264 | 9 | — | 0480-tools-1.js |
| prMake | 35274 | 75 | — | 0480-tools-1.js |
| prSteps | 35350 | 1 | — | 0480-tools-1.js |
| prAsk | 35351 | 6 | — | 0480-tools-1.js |
| prAnswer | 35358 | 8 | — | 0480-tools-1.js |
| prParts | 35367 | 7 | — | 0480-tools-1.js |
| prJudge | 35375 | 23 | — | 0480-tools-1.js |
| prHint | 35399 | 11 | — | 0480-tools-1.js |
| prRedo | 35410 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35411 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35412 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35416 | 2 | — | 0480-tools-1.js |
| prIsIT | 35418 | 1 | — | 0480-tools-1.js |
| prSub | 35419 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35420 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35421 | 76 | — | 0480-tools-1.js |
| prAskIT | 35497 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35523 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35535 | 18 | — | 0480-tools-1.js |
| prHintIT | 35554 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35582 | 32 | — | 0480-tools-1.js |
| itGoName | 35730 | 6 | — | 0490-tools-2.js |
| itGo | 35736 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35741 | 23 | — | 0490-tools-2.js |
| openITIndex | 35764 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35778 | 13 | — | 0490-tools-2.js |
| prPrint | 35791 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35801 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35911 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35995 | 1 | — | 0490-tools-2.js |
| cardOf | 36004 | 1 | — | 0490-tools-2.js |
| levelName | 36005 | 1 | — | 0490-tools-2.js |
| openLearn | 36006 | 31 | — | 0490-tools-2.js |
| cardGraph | 36038 | 37 | — | 0490-tools-2.js |
| cardExample | 36079 | 18 | — | 0490-tools-2.js |
| cardSection | 36097 | 1 | — | 0490-tools-2.js |
| symLearned | 36114 | 1 | — | 0490-tools-2.js |
| symDictInto | 36115 | 25 | — | 0490-tools-2.js |
| symExample | 36144 | 7 | — | 0490-tools-2.js |
| symSlider | 36152 | 28 | — | 0490-tools-2.js |
| openSymCard | 36181 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36208 | 33 | — | 0490-tools-2.js |
| openCard | 36242 | 34 | — | 0490-tools-2.js |
| autoArgs | 36277 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36278 | 27 | — | 0490-tools-2.js |
| keyWhere | 36309 | 8 | — | 0490-tools-2.js |
| howShown | 36317 | 1 | — | 0490-tools-2.js |
| howGo | 36318 | 1 | — | 0490-tools-2.js |
| howRow | 36319 | 9 | — | 0490-tools-2.js |
| cardForLine | 36329 | 24 | — | 0490-tools-2.js |
| cardKeys | 36354 | 1 | — | 0490-tools-2.js |
| cardHow | 36359 | 7 | — | 0490-tools-2.js |
| lsE | 36367 | 1 | — | 0490-tools-2.js |
| lsS | 36368 | 1 | — | 0490-tools-2.js |
| ownText | 36370 | 1 | — | 0490-tools-2.js |
| lessonFill | 36381 | 10 | — | 0490-tools-2.js |
| prHow | 36393 | 1 | — | 0490-tools-2.js |
| unitSheet | 36396 | 10 | — | 0490-tools-2.js |
| newestLine | 36409 | 1 | — | 0490-tools-2.js |
| openToolId | 36410 | 1 | — | 0490-tools-2.js |
| open3dTry | 36411 | 7 | — | 0490-tools-2.js |
| needLine | 36418 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36419 | 36 | — | 0490-tools-2.js |
| openAppCard | 36455 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36474 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36479 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36487 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36499 | 8 | — | 0500-lists.js |
| openLists | 36507 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36531 | 2 | — | 0510-result-actions.js |
| copyActs | 36533 | 1 | — | 0510-result-actions.js |
| valueSheet | 36534 | 6 | — | 0510-result-actions.js |
| resultSheet | 36548 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36561 | 7 | — | 0510-result-actions.js |
| keepResult | 36576 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36586 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36762 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36970 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37012 | 1 | — | 0520-settings.js |
| updateChips | 37013 | 12 | — | 0520-settings.js |
| fitBar | 37033 | 6 | — | 0520-settings.js |
| fitEntry | 37058 | 27 | — | 0520-settings.js |
| fieldInSight | 37087 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37097 | 10 | — | 0520-settings.js |
| precisionOther | 37108 | 6 | — | 0520-settings.js |
| cycle | 37114 | 7 | — | 0520-settings.js |
| quickNow | 37125 | 1 | — | 0520-settings.js |
| quickSheet | 37126 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37148 | 6 | — | 0520-settings.js |
| saveSettings | 37159 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37177 | 5 | — | 0530-about.js |
| shareApp | 37183 | 6 | — | 0530-about.js |
| sendFeedback | 37191 | 9 | — | 0530-about.js |
| openAbout | 37200 | 53 | — | 0530-about.js |
| loadLicenses | 37254 | 10 | — | 0530-about.js |
| openLicenses | 37264 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37293 | 1 | — | 0540-pro.js |
| proPrompt | 37299 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37336 | 5 | — | 0540-pro.js |
| openTerms | 37344 | 1 | — | 0540-pro.js |
| cautionLine | 37350 | 4 | — | 0540-pro.js |
| joinSentences | 37355 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37360 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37372 | 1 | — | 0540-pro.js |
| PRO_LINE | 37374 | 24 | — | 0540-pro.js |
| PRO_INFO | 37399 | 32 | — | 0540-pro.js |
| proFeatures | 37435 | 7 | — | 0540-pro.js |
| proIco | 37465 | 6 | — | 0540-pro.js |
| freeFeatures | 37472 | 6 | — | 0540-pro.js |
| openPro | 37478 | 7 | — | 0540-pro.js |
| proStrip | 37489 | 18 | — | 0540-pro.js |
| fillPro | 37507 | 78 | — | 0540-pro.js |
| buyPro | 37585 | 4 | — | 0540-pro.js |
| restorePro | 37589 | 5 | — | 0540-pro.js |
| proChanged | 37595 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37611 | 30 | — | 0550-export.js |
| plainNumber | 37646 | 4 | — | 0550-export.js |
| clearHistImport | 37658 | 4 | histImport | 0550-export.js |
| importHistory | 37662 | 6 | histImport | 0550-export.js |
| csvContext | 37683 | 6 | — | 0550-export.js |
| readContext | 37689 | 13 | — | 0550-export.js |
| mapSnapshot | 37702 | 1 | — | 0550-export.js |
| fitFormOk | 37707 | 1 | — | 0550-export.js |
| histArith | 37708 | 1 | — | 0550-export.js |
| histValueOk | 37709 | 1 | — | 0550-export.js |
| saysExact | 37712 | 1 | — | 0550-export.js |
| keptValueOk | 37713 | 1 | — | 0550-export.js |
| histDec | 37721 | 1 | — | 0550-export.js |
| histKindCell | 37729 | 1 | — | 0550-export.js |
| histValueCell | 37737 | 1 | — | 0550-export.js |
| histSolFits | 37740 | 9 | — | 0550-export.js |
| histValueFits | 37752 | 21 | — | 0550-export.js |
| histToolFromFile | 37777 | 15 | — | 0550-export.js |
| exprForm | 37796 | 1 | — | 0550-export.js |
| histKeyExpr | 37797 | 1 | — | 0550-export.js |
| histFromComma | 37799 | 7 | — | 0550-export.js |
| histFromFile | 37810 | 6 | — | 0550-export.js |
| histExprFromFile | 37819 | 4 | — | 0550-export.js |
| histMinute | 37825 | 1 | — | 0550-export.js |
| histFileSame | 37838 | 23 | — | 0550-export.js |
| histAnswerKey | 37864 | 6 | — | 0550-export.js |
| histSameLine | 37873 | 2 | — | 0550-export.js |
| renumberRead | 37879 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37894 | 6 | — | 0550-export.js |
| parseHistoryFile | 37901 | 98 | — | 0550-export.js |
| histCsvKey | 38024 | 1 | — | 0550-export.js |
| readHistoryFile | 38033 | 85 | histPinned | 0550-export.js |
| historyFileText | 38122 | 1 | — | 0550-export.js |
| exportHistory | 38125 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38149 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38154 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38162 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38172 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38178 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38187 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38205 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38235 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38258 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38270 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38281 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38319 | 7 | — | 0570-back-pause.js |
| resetKeys | 38330 | 5 | — | 0570-back-pause.js |
| resetSheet | 38335 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38360 | 12 | — | 0570-back-pause.js |
| undoReady | 38374 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38378 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38380 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38383 | 7 | — | 0570-back-pause.js |
| resetAll | 38390 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38420 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38429 | 23 | — | 0570-back-pause.js |
| defsOf | 38452 | 1 | — | 0570-back-pause.js |
| namesGone | 38454 | 10 | — | 0570-back-pause.js |
| putBackLater | 38467 | 7 | — | 0570-back-pause.js |
| lostSheet | 38476 | 10 | — | 0570-back-pause.js |
| resetUndo | 38486 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38547 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38556 | 4 | — | 0570-back-pause.js |
| plainObj | 38560 | 1 | — | 0570-back-pause.js |
| keptInner | 38562 | 1 | — | 0570-back-pause.js |
| nameOk | 38564 | 1 | — | 0570-back-pause.js |
| textOk | 38565 | 1 | — | 0570-back-pause.js |
| defVarOk | 38566 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38567 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38570 | 2 | — | 0570-back-pause.js |
| backupValue | 38573 | 57 | — | 0570-back-pause.js |
| backupCheck | 38633 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38682 | 4 | — | 0570-back-pause.js |
| utf8Size | 38707 | 10 | — | 0570-back-pause.js |
| megabytes | 38717 | 1 | — | 0570-back-pause.js |
| groupedInt | 38718 | 1 | — | 0570-back-pause.js |
| backupOver | 38720 | 35 | — | 0570-back-pause.js |
| backupData | 38756 | 24 | — | 0570-back-pause.js |
| backupExport | 38780 | 31 | — | 0570-back-pause.js |
| backupSaved | 38812 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38826 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38844 | 13 | — | 0570-back-pause.js |
| backupArrived | 38858 | 7 | — | 0570-back-pause.js |
| backupSheet | 38866 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38896 | 1 | — | 0570-back-pause.js |
| defineEach | 38898 | 13 | — | 0570-back-pause.js |
| backupApply | 38911 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38962 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38963 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38996 | 3 | — | 0580-boot.js |
| activeSkin | 38999 | 1 | — | 0580-boot.js |
| skinFace | 39001 | 6 | — | 0580-boot.js |
| openSettingAt | 39008 | 8 | — | 0580-boot.js |
| openThemes | 39017 | 5 | — | 0580-boot.js |
| closeSkinTip | 39027 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39028 | 21 | skinTip | 0580-boot.js |
| tellBars | 39052 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39062 | 7 | — | 0580-boot.js |
| addKeyHint | 39070 | 4 | — | 0580-boot.js |
| syncKeyHints | 39074 | 6 | — | 0580-boot.js |
| fitKeyHints | 39082 | 13 | — | 0580-boot.js |
| applyTheme | 39096 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39127 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39152 | 19 | — | 0580-boot.js |
| chooseLanguage | 39174 | 5 | — | 0580-boot.js |
| langAutoLabel | 39180 | 5 | — | 0580-boot.js |
| langAutoNote | 39185 | 1 | — | 0580-boot.js |
| setLanguage | 39186 | 25 | — | 0580-boot.js |
| laterScript | 39239 | 21 | — | 0580-boot.js |
| holdTaps | 39261 | 8 | — | 0580-boot.js |
| boot | 39269 | 33 | — | 0580-boot.js |
| startupMark | 39307 | 8 | — | 0580-boot.js |
| startEngine | 39322 | 44 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39366 | 7 | — | 0580-boot.js |
