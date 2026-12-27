# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,365、ページの関数の一番上の関数 1,808、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24785 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32962 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31980 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26205 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5765 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33879 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24529 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27659 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29783 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14854 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36737 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18237 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26874 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23614 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9739 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20920 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35029 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22607 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21692 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18460 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12257 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23406 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31573 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28088 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19024 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34724 | 146 | tools | 0480-tools-1.js |
| revShells | 17716 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17980 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5062 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15558 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12427 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1890 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2885 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1711 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11481 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1897 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2390 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28269 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8854 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2852 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28382 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31852 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1894 | 57 | 2 | keepLine, releaseKept |
| histSel | 1871 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1899 | 8 | 2 | liveCell, liveCellOff |
| page | 2181 | 8 | 2 | setPage, settingsChanged |
| sugData | 13596 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1873 | 5 | 2 | memAdd, memOp |
| backupTip | 38936 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1871 | 4 | 2 | closeNews, showNews |
| fromBand | 1900 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5687 | 4 | 2 | commit, commitWork |
| stopping | 5687 | 4 | 2 | commit, commitWork |
| ansLater | 571 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39001 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 349 | 2 | 2 | hideToast, toast |
| histQuery | 1871 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1899 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1970 | 2 | 2 | autoFold, foldKeys |
| refitT | 867 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 951 | 1 | 2 | openSettings, saveSettings |
| livePending | 1898 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3607 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5687 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12916 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13596 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37630 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38244 | 1 | 2 | fileSaved, saveText |
| S | 916 | 81 | 1 | openSettings |
| NF | 983 | 46 | 1 | applyNumFmt |
| commaMode | 983 | 30 | 1 | applyNumFmt |
| engineReady | 3607 | 12 | 1 | startEngine |
| ansNos | 1729 | 10 | 1 | setAnsNos |
| PRO | 1269 | 6 | 1 | proChanged |
| dualKeys | 2390 | 6 | 1 | applyDualKeys |
| keysFolded | 2434 | 6 | 1 | foldKeys |
| rpnKeys | 2345 | 5 | 1 | buildKeypad |
| histTouching | 1913 | 4 | 1 | histTouchEnd |
| digitsSeen | 29199 | 4 | 1 | digitsMark |
| histReveal | 1903 | 3 | 1 | revealHistLine |
| pinch | 2030 | 3 | 1 | bindPinch |
| engineName | 37142 | 3 | 1 | startEngine |
| ansFromPage | 581 | 2 | 1 | setAnsFromPage |
| liveRes | 1898 | 2 | 1 | showPreview |
| progEl | 2562 | 2 | 1 | progBand |
| rpnEl | 2762 | 2 | 1 | rpnPaint |
| previewTimer | 3607 | 2 | 1 | exprChanged |
| busyTimer | 5687 | 2 | 1 | commitWork |
| flashTimer | 6058 | 2 | 1 | flashRecorded |
| iRad | 15969 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 339 | 1 | — | 0020-helpers.js |
| trf | 342 | 1 | — | 0020-helpers.js |
| vibrate | 347 | 1 | — | 0020-helpers.js |
| toast | 352 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 381 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 386 | 7 | toastTimer | 0020-helpers.js |
| copyText | 395 | 4 | — | 0020-helpers.js |
| openUrl | 399 | 4 | — | 0020-helpers.js |
| manualLang | 413 | 1 | — | 0020-helpers.js |
| manualUrl | 414 | 1 | — | 0020-helpers.js |
| manualPdf | 415 | 1 | — | 0020-helpers.js |
| loadManual | 416 | 11 | — | 0020-helpers.js |
| openManualWeb | 428 | 4 | — | 0020-helpers.js |
| openManual | 433 | 13 | — | 0020-helpers.js |
| renderManual | 446 | 33 | — | 0020-helpers.js |
| manualGo | 479 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 537 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 587 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 845 | 1 | — | 0040-settings.js |
| clampText | 846 | 1 | — | 0040-settings.js |
| textFactor | 847 | 1 | — | 0040-settings.js |
| textScale | 848 | 1 | — | 0040-settings.js |
| histScale | 849 | 1 | — | 0040-settings.js |
| wrapMode | 857 | 1 | — | 0040-settings.js |
| wrapChars | 858 | 1 | — | 0040-settings.js |
| applyWrap | 859 | 5 | — | 0040-settings.js |
| applyTextSize | 868 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 884 | 5 | refitT | 0040-settings.js |
| setTextFactor | 891 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 965 | 4 | — | 0050-number-format.js |
| localeFormat | 972 | 11 | — | 0050-number-format.js |
| groupLike | 990 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1005 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1044 | 14 | — | 0050-number-format.js |
| isDigit | 1058 | 1 | — | 0050-number-format.js |
| ungroupDots | 1064 | 5 | — | 0050-number-format.js |
| unApart | 1072 | 1 | — | 0050-number-format.js |
| toInternal | 1073 | 12 | — | 0050-number-format.js |
| basedPoint | 1086 | 1 | — | 0050-number-format.js |
| toDisplay | 1091 | 1 | — | 0050-number-format.js |
| answerDisplay | 1093 | 1 | — | 0050-number-format.js |
| withSigns | 1094 | 7 | — | 0050-number-format.js |
| displayed | 1101 | 8 | — | 0050-number-format.js |
| mathSource | 1126 | 13 | — | 0050-number-format.js |
| commaMath | 1140 | 17 | — | 0050-number-format.js |
| decSign | 1158 | 1 | — | 0050-number-format.js |
| digitSpaces | 1170 | 27 | — | 0050-number-format.js |
| groupedRun | 1200 | 11 | — | 0050-number-format.js |
| barsProblem | 1214 | 5 | — | 0050-number-format.js |
| formatProblem | 1220 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1270 | 8 | — | 0060-pro.js |
| proOffered | 1278 | 1 | — | 0060-pro.js |
| hasPro | 1279 | 1 | — | 0060-pro.js |
| proGate | 1350 | 6 | — | 0060-pro.js |
| maxPrecision | 1356 | 1 | — | 0060-pro.js |
| try3dLeft | 1366 | 4 | — | 0060-pro.js |
| can3d | 1370 | 1 | — | 0060-pro.js |
| may3d | 1372 | 1 | — | 0060-pro.js |
| open3dOk | 1374 | 6 | — | 0060-pro.js |
| startTry3d | 1380 | 6 | — | 0060-pro.js |
| endTry3d | 1387 | 7 | — | 0060-pro.js |
| showTry3d | 1394 | 1 | — | 0060-pro.js |
| trycadLeft | 1399 | 1 | — | 0060-pro.js |
| trycadMark | 1403 | 1 | — | 0060-pro.js |
| trycadWasOn | 1404 | 1 | — | 0060-pro.js |
| cadOk | 1405 | 12 | — | 0060-pro.js |
| endTrycad | 1417 | 6 | — | 0060-pro.js |
| left3d | 1425 | 6 | — | 0060-pro.js |
| reviewApi | 1455 | 4 | — | 0060-pro.js |
| reviewRec | 1459 | 1 | — | 0060-pro.js |
| installTime | 1467 | 6 | — | 0060-pro.js |
| reviewWhy | 1474 | 22 | — | 0060-pro.js |
| reviewMoment | 1497 | 6 | — | 0060-pro.js |
| askReview | 1503 | 6 | — | 0060-pro.js |
| reviewNote | 1509 | 1 | — | 0060-pro.js |
| noteUse | 1515 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1520 | 9 | — | 0060-pro.js |
| reviewDone | 1530 | 7 | — | 0060-pro.js |
| decimalsOnly | 1544 | 1 | — | 0060-pro.js |
| withFraction | 1546 | 1 | — | 0060-pro.js |
| optsFor | 1547 | 4 | — | 0060-pro.js |
| addNotes | 1554 | 4 | — | 0060-pro.js |
| exactBeside | 1561 | 4 | — | 0060-pro.js |
| plainerForms | 1565 | 19 | — | 0060-pro.js |
| engineOpts | 1584 | 7 | — | 0060-pro.js |
| timeLimit | 1616 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1634 | 14 | — | 0070-history.js |
| histLineCheck | 1676 | 16 | — | 0070-history.js |
| validAnsNo | 1692 | 1 | — | 0070-history.js |
| histNoOf | 1710 | 1 | — | 0070-history.js |
| numberLines | 1713 | 6 | histNo | 0070-history.js |
| ansSkip | 1728 | 1 | — | 0070-history.js |
| setAnsNos | 1737 | 4 | ansNos | 0070-history.js |
| ansOf | 1743 | 13 | — | 0070-history.js |
| ansFollowHistory | 1758 | 9 | — | 0070-history.js |
| ansOfNow | 1768 | 7 | — | 0070-history.js |
| keepAsAns | 1777 | 15 | — | 0070-history.js |
| ansAgain | 1792 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1815 | 6 | — | 0070-history.js |
| ansNowAt | 1822 | 6 | — | 0070-history.js |
| toAsk | 1843 | 1 | — | 0070-history.js |
| askUses | 1844 | 16 | — | 0070-history.js |
| saveHistoryNow | 1861 | 1 | — | 0070-history.js |
| trimHistory | 1864 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1924 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1930 | 1 | — | 0080-elements-1.js |
| histUser | 1931 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1932 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1958 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1973 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1984 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2006 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2012 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2031 | 1 | — | 0080-elements-1.js |
| pinchApply | 2034 | 9 | — | 0080-elements-1.js |
| freezeLong | 2047 | 9 | — | 0080-elements-1.js |
| thawLong | 2056 | 1 | — | 0080-elements-1.js |
| bindPinch | 2057 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2167 | 1 | — | 0080-elements-1.js |
| makeKey | 2206 | 46 | — | 0080-elements-1.js |
| bindPress | 2255 | 25 | — | 0080-elements-1.js |
| openVarPop | 2283 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2295 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2301 | 1 | — | 0080-elements-1.js |
| symPage | 2305 | 23 | — | 0080-elements-1.js |
| symFields | 2329 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2346 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2392 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2415 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2416 | 12 | — | 0080-elements-1.js |
| foldKeys | 2435 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2451 | 35 | — | 0080-elements-1.js |
| setPage | 2486 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2499 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2512 | 9 | — | 0080-elements-1.js |
| progOn | 2532 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2533 | 4 | — | 0080-elements-1.js |
| progType | 2538 | 7 | — | 0080-elements-1.js |
| progInt | 2546 | 5 | — | 0080-elements-1.js |
| progParts | 2551 | 11 | — | 0080-elements-1.js |
| progBand | 2563 | 10 | progEl | 0080-elements-1.js |
| progSave | 2573 | 1 | — | 0080-elements-1.js |
| rpnClean | 2589 | 10 | — | 0080-elements-1.js |
| rpnItem | 2600 | 8 | — | 0080-elements-1.js |
| rpnLine | 2609 | 1 | — | 0080-elements-1.js |
| rpnFill | 2611 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2618 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2625 | 1 | — | 0080-elements-1.js |
| rpnSave | 2627 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2628 | 1 | — | 0080-elements-1.js |
| rpnKey | 2632 | 7 | — | 0080-elements-1.js |
| rpnArg | 2642 | 14 | — | 0080-elements-1.js |
| rpnWork | 2659 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2669 | 1 | — | 0080-elements-1.js |
| rpnTake | 2670 | 16 | — | 0080-elements-1.js |
| rpnOp | 2686 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2711 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2722 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2733 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2739 | 7 | — | 0080-elements-1.js |
| rpnShown | 2750 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2763 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2792 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2795 | 6 | — | 0080-elements-1.js |
| progRefresh | 2802 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2807 | 37 | — | 0080-elements-1.js |
| offerUndo | 2853 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2858 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2876 | 6 | — | 0080-elements-1.js |
| nfOpts | 2886 | 1 | — | 0080-elements-1.js |
| tgt | 2890 | 1 | — | 0080-elements-1.js |
| boxed | 2890 | 1 | — | 0080-elements-1.js |
| targetChanged | 2893 | 1 | — | 0080-elements-1.js |
| boxSelected | 2895 | 1 | — | 0080-elements-1.js |
| stepOver | 2897 | 1 | — | 0080-elements-1.js |
| insert | 2898 | 34 | — | 0080-elements-1.js |
| naturalKey | 2937 | 17 | — | 0080-elements-1.js |
| naturalMove | 2956 | 11 | — | 0080-elements-1.js |
| mlOn | 2975 | 1 | — | 0080-elements-1.js |
| mlSetup | 2986 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3017 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3019 | 1 | — | 0080-elements-1.js |
| mlFromField | 3023 | 22 | — | 0080-elements-1.js |
| mlPlain | 3045 | 5 | — | 0080-elements-1.js |
| mlChanged | 3052 | 9 | — | 0080-elements-1.js |
| mlText | 3061 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3062 | 2 | — | 0080-elements-1.js |
| mlWords | 3065 | 5 | — | 0080-elements-1.js |
| mlInsert | 3071 | 14 | — | 0080-elements-1.js |
| mlAction | 3086 | 8 | — | 0080-elements-1.js |
| action | 3094 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3184 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3303 | 14 | — | 0080-elements-1.js |
| autosize | 3317 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3339 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3346 | 15 | — | 0080-elements-1.js |
| revealX | 3361 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3384 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3419 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3420 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3456 | 1 | — | 0086-key-modes.js |
| kmParen | 3458 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3464 | 5 | — | 0086-key-modes.js |
| kmBuild | 3469 | 12 | — | 0086-key-modes.js |
| firstModes | 3482 | 5 | — | 0086-key-modes.js |
| kmTitle | 3487 | 1 | — | 0086-key-modes.js |
| kmChoose | 3488 | 5 | — | 0086-key-modes.js |
| kmSet | 3493 | 4 | — | 0086-key-modes.js |
| kmSync | 3498 | 23 | — | 0086-key-modes.js |
| kmLeave | 3522 | 1 | — | 0086-key-modes.js |
| focusExpr | 3523 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3537 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3556 | 9 | — | 0090-elements-2.js |
| givenExpr | 3572 | 25 | — | 0090-elements-2.js |
| normalizeField | 3597 | 7 | — | 0090-elements-2.js |
| noteField | 3614 | 9 | — | 0090-elements-2.js |
| stepField | 3623 | 13 | — | 0090-elements-2.js |
| syncTyping | 3638 | 1 | — | 0090-elements-2.js |
| exprChanged | 3639 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3660 | 1 | — | 0090-elements-2.js |
| asRead | 3661 | 1 | — | 0090-elements-2.js |
| treeProblem | 3663 | 23 | — | 0090-elements-2.js |
| isOpen | 3687 | 1 | — | 0090-elements-2.js |
| updateMathView | 3691 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3724 | 9 | — | 0090-elements-2.js |
| mathMarks | 3736 | 9 | — | 0090-elements-2.js |
| naturalSource | 3751 | 8 | — | 0090-elements-2.js |
| revealAt | 3759 | 10 | — | 0090-elements-2.js |
| revealIn | 3770 | 5 | — | 0090-elements-2.js |
| inputNotes | 3821 | 72 | — | 0090-elements-2.js |
| withNotes | 3895 | 10 | — | 0090-elements-2.js |
| previewFor | 3907 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3932 | 9 | — | 0090-elements-2.js |
| previewRefs | 3944 | 9 | — | 0090-elements-2.js |
| stopPreview | 3955 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3956 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3995 | 17 | — | 0090-elements-2.js |
| resultOf | 4014 | 1 | — | 0090-elements-2.js |
| shownText | 4015 | 6 | — | 0090-elements-2.js |
| displayResult | 4021 | 7 | — | 0090-elements-2.js |
| typedAgain | 4032 | 5 | — | 0090-elements-2.js |
| copyResultText | 4037 | 5 | — | 0090-elements-2.js |
| latexOf | 4045 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4079 | 20 | — | 0090-elements-2.js |
| ungroupText | 4101 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4107 | 4 | — | 0090-elements-2.js |
| resultText | 4111 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4122 | 40 | — | 0090-elements-2.js |
| supText | 4175 | 1 | — | 0090-elements-2.js |
| topApprox | 4177 | 13 | — | 0090-elements-2.js |
| answerWords | 4193 | 6 | — | 0090-elements-2.js |
| resultLines | 4200 | 7 | — | 0090-elements-2.js |
| hasUnits | 4208 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4216 | 7 | — | 0090-elements-2.js |
| numberNodes | 4226 | 41 | — | 0090-elements-2.js |
| plainInto | 4268 | 14 | — | 0090-elements-2.js |
| groupText | 4288 | 14 | — | 0090-elements-2.js |
| mathWords | 4306 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4370 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4401 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4438 | 7 | — | 0090-elements-2.js |
| showResult | 4445 | 20 | — | 0090-elements-2.js |
| showReply | 4465 | 1 | — | 0090-elements-2.js |
| fitLines | 4468 | 34 | — | 0090-elements-2.js |
| isMathWord | 4505 | 1 | — | 0090-elements-2.js |
| mathResult | 4508 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4719 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4720 | 6 | — | 0090-elements-2.js |
| argName | 4806 | 8 | — | 0090-elements-2.js |
| argNames | 4814 | 1 | — | 0090-elements-2.js |
| kindText | 4815 | 7 | — | 0090-elements-2.js |
| localMessage | 4824 | 16 | — | 0090-elements-2.js |
| sayable | 4848 | 1 | — | 0090-elements-2.js |
| POLE | 4849 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4850 | 1 | — | 0090-elements-2.js |
| typedCall | 4852 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4856 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4867 | 1 | — | 0100-giac-1.js |
| casKind | 4871 | 4 | — | 0100-giac-1.js |
| lateReply | 4875 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4877 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4890 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4891 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4901 | 7 | — | 0100-giac-1.js |
| casHint | 4909 | 13 | — | 0100-giac-1.js |
| casLoad | 4925 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4929 | 9 | — | 0100-giac-1.js |
| casFailText | 4940 | 1 | — | 0100-giac-1.js |
| casPlain | 4947 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4948 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4953 | 6 | — | 0100-giac-1.js |
| casChecks | 4962 | 1 | — | 0100-giac-1.js |
| casSame | 4963 | 1 | — | 0100-giac-1.js |
| casClose | 4963 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4964 | 1 | — | 0100-giac-1.js |
| casCheck | 4964 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4971 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5001 | 21 | — | 0100-giac-1.js |
| casAngled | 5027 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5033 | 16 | — | 0100-giac-1.js |
| casSigned | 5052 | 9 | — | 0100-giac-1.js |
| casTry | 5062 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5210 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5233 | 66 | — | 0100-giac-1.js |
| whyNone | 5300 | 6 | — | 0100-giac-1.js |
| topArgs | 5307 | 10 | — | 0100-giac-1.js |
| orderNote | 5319 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5322 | 1 | — | 0100-giac-1.js |
| engineForm | 5323 | 1 | — | 0100-giac-1.js |
| exactAgain | 5334 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5345 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5383 | 15 | — | 0100-giac-1.js |
| quantityName | 5398 | 1 | — | 0100-giac-1.js |
| dimText | 5400 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5412 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5422 | 11 | — | 0100-giac-1.js |
| targetOf | 5434 | 19 | — | 0100-giac-1.js |
| dimSum | 5454 | 1 | — | 0100-giac-1.js |
| powersOf | 5455 | 1 | — | 0100-giac-1.js |
| sourceOf | 5457 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5476 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5477 | 1 | — | 0100-giac-1.js |
| otherKind | 5478 | 1 | — | 0100-giac-1.js |
| nearKind | 5481 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5537 | 25 | — | 0100-giac-1.js |
| showPreview | 5570 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5582 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5583 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5584 | 39 | — | 0100-giac-1.js |
| inchHint | 5626 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5640 | 1 | — | 0100-giac-1.js |
| symbolNote | 5643 | 21 | — | 0100-giac-1.js |
| inNote | 5665 | 4 | — | 0100-giac-1.js |
| inchNote | 5669 | 10 | — | 0100-giac-1.js |
| cutMessage | 5680 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5702 | 1 | — | 0100-giac-1.js |
| fieldStep | 5703 | 1 | — | 0100-giac-1.js |
| later | 5704 | 1 | — | 0100-giac-1.js |
| waits | 5705 | 1 | — | 0100-giac-1.js |
| commit | 5726 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5745 | 5 | — | 0100-giac-1.js |
| unanswered | 5752 | 7 | — | 0100-giac-1.js |
| exactCame | 5762 | 3 | — | 0100-giac-1.js |
| commitWork | 5765 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6050 | 1 | — | 0100-giac-1.js |
| keptStale | 6051 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6055 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6059 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6069 | 12 | — | 0100-giac-1.js |
| keepLine | 6081 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6122 | 20 | — | 0100-giac-1.js |
| releaseKept | 6144 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6176 | 1 | — | 0100-giac-1.js |
| keptCut | 6183 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6234 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6259 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6292 | 16 | — | 0100-giac-1.js |
| definitionKept | 6310 | 23 | — | 0100-giac-1.js |
| definitionMade | 6333 | 11 | — | 0100-giac-1.js |
| setInput | 6344 | 12 | — | 0100-giac-1.js |
| hasAns | 6362 | 1 | — | 0110-giac-2.js |
| ansResolved | 6363 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6384 | 7 | — | 0110-giac-2.js |
| announce | 6416 | 7 | — | 0110-giac-2.js |
| formBoxes | 6449 | 1 | — | 0110-giac-2.js |
| cfRow | 6451 | 1 | — | 0110-giac-2.js |
| cfCol | 6452 | 1 | — | 0110-giac-2.js |
| cfOp | 6453 | 1 | — | 0110-giac-2.js |
| cfBig | 6454 | 1 | — | 0110-giac-2.js |
| cfT | 6455 | 1 | — | 0110-giac-2.js |
| cfLbl | 6456 | 1 | — | 0110-giac-2.js |
| textWidth | 6556 | 1 | — | 0110-giac-2.js |
| cfTeX | 6558 | 1 | — | 0110-giac-2.js |
| renderTeX | 6559 | 4 | — | 0110-giac-2.js |
| scanBox | 6567 | 11 | — | 0110-giac-2.js |
| boxText | 6579 | 5 | — | 0110-giac-2.js |
| asUnknown | 6587 | 5 | — | 0110-giac-2.js |
| formUnknown | 6595 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6597 | 9 | — | 0110-giac-2.js |
| formVar | 6607 | 5 | — | 0110-giac-2.js |
| formValue | 6612 | 10 | — | 0110-giac-2.js |
| eqNames | 6623 | 4 | — | 0110-giac-2.js |
| countEq | 6627 | 1 | — | 0110-giac-2.js |
| formProblems | 6629 | 36 | — | 0110-giac-2.js |
| formMissing | 6666 | 9 | — | 0110-giac-2.js |
| openForm | 6676 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6799 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6861 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6885 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6935 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6939 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6974 | 7 | — | 0110-giac-2.js |
| showCellPos | 6981 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6986 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7015 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7025 | 1 | — | 0110-giac-2.js |
| buildEquations | 7026 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7060 | 2 | — | 0110-giac-2.js |
| removeEquation | 7062 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7073 | 6 | — | 0110-giac-2.js |
| eqSide | 7080 | 5 | — | 0110-giac-2.js |
| solveExpr | 7085 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7099 | 4 | — | 0110-giac-2.js |
| closeForm | 7103 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7115 | 4 | — | 0110-giac-2.js |
| focusBox | 7122 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7131 | 11 | — | 0110-giac-2.js |
| formEnter | 7145 | 17 | — | 0110-giac-2.js |
| formChanged | 7162 | 68 | — | 0110-giac-2.js |
| revealResult | 7234 | 14 | — | 0110-giac-2.js |
| formInsert | 7249 | 17 | — | 0110-giac-2.js |
| formCalculate | 7266 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7299 | 8 | — | 0110-giac-2.js |
| formRestore | 7307 | 8 | — | 0110-giac-2.js |
| formRemember | 7316 | 19 | — | 0110-giac-2.js |
| keepDraft | 7338 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7343 | 5 | — | 0110-giac-2.js |
| formStep | 7349 | 14 | — | 0110-giac-2.js |
| formClear | 7363 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7374 | 23 | — | 0110-giac-2.js |
| matrixCells | 7398 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7408 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7421 | 8 | — | 0110-giac-2.js |
| tableIn | 7438 | 18 | — | 0110-giac-2.js |
| splitRow | 7456 | 1 | — | 0110-giac-2.js |
| pasteValue | 7472 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7480 | 10 | — | 0110-giac-2.js |
| pastedValues | 7491 | 7 | — | 0110-giac-2.js |
| pastedCells | 7499 | 8 | — | 0110-giac-2.js |
| pasteText | 7509 | 6 | — | 0110-giac-2.js |
| clipApi | 7518 | 1 | — | 0110-giac-2.js |
| clipShow | 7521 | 4 | — | 0110-giac-2.js |
| clipLook | 7525 | 8 | — | 0110-giac-2.js |
| clipPaste | 7533 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7546 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7615 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7624 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7653 | 27 | — | 0110-giac-2.js |
| parseBlock | 7681 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7695 | 21 | — | 0110-giac-2.js |
| formPaste | 7716 | 28 | — | 0110-giac-2.js |
| splitTop | 7746 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7757 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7800 | 9 | — | 0110-giac-2.js |
| hasX | 7815 | 1 | — | 0110-giac-2.js |
| r6 | 7816 | 1 | — | 0110-giac-2.js |
| eqVars | 7817 | 4 | — | 0110-giac-2.js |
| formGraphable | 7821 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7841 | 12 | — | 0110-giac-2.js |
| around | 7853 | 1 | — | 0110-giac-2.js |
| pairText | 7855 | 1 | — | 0110-giac-2.js |
| formGraph | 7856 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7940 | 11 | — | 0120-giac-3.js |
| plotSystem | 7952 | 15 | — | 0120-giac-3.js |
| matrixRows | 7978 | 15 | — | 0120-giac-3.js |
| graphRoute | 7993 | 39 | — | 0120-giac-3.js |
| graphOf | 8032 | 23 | — | 0120-giac-3.js |
| graphLabel | 8056 | 2 | — | 0120-giac-3.js |
| plottable | 8063 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8072 | 1 | — | 0120-giac-3.js |
| beforeClose | 8074 | 4 | — | 0120-giac-3.js |
| selectBox | 8080 | 17 | — | 0120-giac-3.js |
| firstPart | 8099 | 1 | — | 0120-giac-3.js |
| referenceParts | 8113 | 1 | — | 0120-giac-3.js |
| referenceText | 8114 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8115 | 1 | — | 0120-giac-3.js |
| lineRefs | 8117 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8118 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8145 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8167 | 1 | — | 0120-giac-3.js |
| asValue | 8170 | 1 | — | 0120-giac-3.js |
| refsPut | 8172 | 23 | — | 0120-giac-3.js |
| putAns | 8201 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8212 | 1 | — | 0120-giac-3.js |
| isOwnName | 8223 | 1 | — | 0120-giac-3.js |
| ansApart | 8224 | 1 | — | 0120-giac-3.js |
| ansFixed | 8225 | 12 | — | 0120-giac-3.js |
| ansNot | 8237 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8251 | 1 | — | 0120-giac-3.js |
| hasConstant | 8284 | 4 | — | 0120-giac-3.js |
| rowValue | 8289 | 9 | — | 0120-giac-3.js |
| insertText | 8302 | 1 | — | 0120-giac-3.js |
| wrapValue | 8303 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8306 | 7 | — | 0120-giac-3.js |
| roundHowText | 8314 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8320 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8326 | 1 | — | 0120-giac-3.js |
| sureZeros | 8331 | 5 | — | 0120-giac-3.js |
| farFrom | 8337 | 8 | — | 0120-giac-3.js |
| halfUlp | 8346 | 1 | — | 0120-giac-3.js |
| keptValue | 8354 | 11 | — | 0120-giac-3.js |
| applyUnc | 8367 | 1 | — | 0120-giac-3.js |
| settlePM | 8372 | 1 | — | 0120-giac-3.js |
| settleUnc | 8377 | 24 | — | 0120-giac-3.js |
| pmRight | 8418 | 1 | — | 0120-giac-3.js |
| lossKind | 8419 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8434 | 1 | — | 0120-giac-3.js |
| lossFound | 8438 | 18 | — | 0120-giac-3.js |
| settleLoss | 8458 | 35 | — | 0120-giac-3.js |
| lossPreview | 8495 | 6 | — | 0120-giac-3.js |
| decParts | 8503 | 1 | — | 0120-giac-3.js |
| sigDigits | 8505 | 1 | — | 0120-giac-3.js |
| roundSig | 8507 | 1 | — | 0120-giac-3.js |
| decAgree | 8509 | 1 | — | 0120-giac-3.js |
| curPrecision | 8511 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8515 | 1 | — | 0120-giac-3.js |
| ansBack | 8531 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8549 | 1 | — | 0120-giac-3.js |
| bigGet | 8555 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8558 | 1 | — | 0120-giac-3.js |
| bigTried | 8559 | 1 | — | 0120-giac-3.js |
| hpGet | 8560 | 1 | — | 0120-giac-3.js |
| selUnc | 8564 | 5 | — | 0120-giac-3.js |
| lineUsable | 8570 | 1 | — | 0120-giac-3.js |
| refApprox | 8572 | 7 | — | 0120-giac-3.js |
| refineRefs | 8583 | 36 | — | 0120-giac-3.js |
| askExact | 8629 | 8 | — | 0120-giac-3.js |
| askValue | 8637 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8653 | 23 | — | 0120-giac-3.js |
| knowSure | 8678 | 26 | — | 0120-giac-3.js |
| sureRefs | 8705 | 6 | — | 0120-giac-3.js |
| lineAgain | 8716 | 1 | — | 0120-giac-3.js |
| ungrouped | 8717 | 1 | — | 0120-giac-3.js |
| bigExact | 8718 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8759 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8771 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8777 | 4 | — | 0120-giac-3.js |
| insertResult | 8782 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8821 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8830 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8832 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8838 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8839 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8847 | 1 | — | 0120-giac-3.js |
| renderHistory | 8855 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8894 | 4 | — | 0120-giac-3.js |
| drawOlder | 8898 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8913 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8917 | 12 | — | 0120-giac-3.js |
| historyItem | 8930 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8993 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9019 | 16 | — | 0120-giac-3.js |
| oneItems | 9042 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9043 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9044 | 11 | — | 0120-giac-3.js |
| oneLines | 9055 | 14 | — | 0120-giac-3.js |
| edgeFade | 9071 | 6 | — | 0120-giac-3.js |
| fadeSel | 9081 | 1 | — | 0120-giac-3.js |
| fadesIn | 9082 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9095 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9107 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9138 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9190 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9191 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9199 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9234 | 1 | — | 0120-giac-3.js |
| historyMenu | 9235 | 93 | — | 0120-giac-3.js |
| functionOfX | 9331 | 8 | — | 0120-giac-3.js |
| outerParens | 9340 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9359 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9418 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9428 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9438 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9451 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9456 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9468 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9470 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9483 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9486 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9506 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9512 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9513 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9520 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9550 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9551 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9555 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9573 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9691 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9739 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9930 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9992 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10027 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10048 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11162 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11176 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11179 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11185 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11186 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11203 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11207 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11208 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11220 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11230 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11292 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11332 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11465 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11507 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11514 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11515 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11527 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11528 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11529 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11530 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11536 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11562 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11576 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11583 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11599 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11668 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11710 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11719 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11728 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11737 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11747 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11763 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11771 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11777 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11793 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11798 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11810 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11811 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11813 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11816 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11822 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11835 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11836 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11838 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11845 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11866 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11877 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11882 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11903 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11913 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11923 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11930 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11938 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11939 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11988 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11992 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12002 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12051 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12069 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12070 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12071 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12072 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12075 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12080 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12087 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12090 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12103 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12105 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12116 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12124 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12152 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12154 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12168 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12184 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12218 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12232 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12239 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12240 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12252 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12257 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12419 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12429 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12447 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12456 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12477 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12483 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12504 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12510 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12520 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12535 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12567 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12572 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12611 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12641 | 4 | — | 0150-a-line-of-the.js |
| layers | 12645 | 17 | — | 0150-a-line-of-the.js |
| panel | 12664 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12709 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12784 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12792 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12809 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12860 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12890 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12917 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12922 | 14 | — | 0160-examples.js |
| runStarter | 12936 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12946 | 1 | — | 0160-examples.js |
| useExample | 13088 | 4 | — | 0160-examples.js |
| openExamples | 13092 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13128 | 8 | — | 0170-catalogs.js |
| readCatalog | 13143 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13209 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13217 | 7 | — | 0170-catalogs.js |
| catName | 13265 | 1 | — | 0170-catalogs.js |
| openCatalog | 13435 | 68 | — | 0170-catalogs.js |
| localName | 13508 | 8 | — | 0170-catalogs.js |
| catalogRow | 13516 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13556 | 6 | — | 0170-catalogs.js |
| argSep | 13564 | 1 | — | 0170-catalogs.js |
| syntaxText | 13565 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13576 | 4 | — | 0170-catalogs.js |
| useItem | 13580 | 5 | — | 0170-catalogs.js |
| unitText | 13623 | 5 | — | 0170-catalogs.js |
| loadSugData | 13628 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13635 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13663 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13679 | 15 | — | 0170-catalogs.js |
| unitsIn | 13696 | 14 | — | 0170-catalogs.js |
| unitNote | 13710 | 1 | — | 0170-catalogs.js |
| conversionChips | 13748 | 13 | — | 0170-catalogs.js |
| nameChips | 13763 | 40 | — | 0170-catalogs.js |
| unitCategory | 13804 | 4 | — | 0170-catalogs.js |
| showSuggest | 13808 | 11 | — | 0170-catalogs.js |
| applySuggest | 13820 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13847 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13889 | 62 | — | 0170-catalogs.js |
| argContext | 13957 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13975 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14012 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14044 | 1 | — | 0180-plot.js |
| topParts | 14046 | 12 | — | 0180-plot.js |
| topEquals | 14059 | 9 | — | 0180-plot.js |
| polarText | 14069 | 1 | — | 0180-plot.js |
| lineItems | 14071 | 28 | — | 0180-plot.js |
| equal2dKey | 14103 | 1 | — | 0180-plot.js |
| equal2dFor | 14104 | 9 | — | 0180-plot.js |
| plotItems | 14113 | 7 | — | 0180-plot.js |
| itemDefines | 14123 | 1 | — | 0180-plot.js |
| boxKind | 14138 | 1 | — | 0180-plot.js |
| tRange | 14140 | 1 | — | 0180-plot.js |
| sampleCurve | 14142 | 28 | — | 0180-plot.js |
| marchCells | 14172 | 48 | — | 0180-plot.js |
| gridAxis | 14220 | 1 | — | 0180-plot.js |
| computeImplicit | 14222 | 50 | — | 0180-plot.js |
| implicitWindow | 14273 | 8 | — | 0180-plot.js |
| shownExpr | 14284 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14296 | 1 | — | 0190-sliders.js |
| fkLetters | 14299 | 4 | — | 0190-sliders.js |
| sliderLetters | 14303 | 10 | — | 0190-sliders.js |
| withSliders | 14314 | 4 | — | 0190-sliders.js |
| sliderOf | 14321 | 9 | — | 0190-sliders.js |
| sliderSet | 14330 | 5 | — | 0190-sliders.js |
| sliderValues | 14335 | 5 | — | 0190-sliders.js |
| sliderShown | 14340 | 1 | — | 0190-sliders.js |
| sliderBox | 14343 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14471 | 22 | — | 0190-sliders.js |
| sliderGif | 14495 | 39 | — | 0190-sliders.js |
| frameWithBand | 14535 | 12 | — | 0190-sliders.js |
| closedCurve | 14549 | 6 | — | 0190-sliders.js |
| selfCrossings | 14561 | 35 | — | 0190-sliders.js |
| crossesItself | 14596 | 40 | — | 0190-sliders.js |
| polarCover | 14645 | 42 | — | 0190-sliders.js |
| overlapShare | 14687 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14727 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14758 | 1 | — | 0190-sliders.js |
| curveValue | 14759 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14780 | 23 | — | 0190-sliders.js |
| computeCurves | 14803 | 12 | — | 0190-sliders.js |
| curvesBox | 14816 | 8 | — | 0190-sliders.js |
| drawCurves | 14824 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14844 | 10 | — | 0190-sliders.js |
| openPlot | 14854 | 213 | — | 0190-sliders.js |
| openPlotWith | 15075 | 30 | — | 0190-sliders.js |
| askEngine | 15110 | 4 | — | 0190-sliders.js |
| askNumber | 15119 | 4 | — | 0190-sliders.js |
| askText | 15125 | 1 | — | 0190-sliders.js |
| withoutC | 15129 | 8 | — | 0190-sliders.js |
| applyPending | 15138 | 45 | — | 0190-sliders.js |
| compute | 15183 | 98 | — | 0190-sliders.js |
| autoView | 15281 | 50 | — | 0190-sliders.js |
| ctlRoom | 15332 | 4 | — | 0190-sliders.js |
| withoutRoom | 15337 | 5 | — | 0190-sliders.js |
| gifRoom | 15343 | 5 | — | 0190-sliders.js |
| niceStep | 15348 | 6 | — | 0190-sliders.js |
| fmt | 15355 | 7 | — | 0190-sliders.js |
| gridValues | 15364 | 8 | — | 0190-sliders.js |
| viewOk | 15373 | 4 | — | 0190-sliders.js |
| draw | 15377 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15488 | 27 | — | 0190-sliders.js |
| shortValue | 15517 | 10 | — | 0190-sliders.js |
| zoom | 15527 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15558 | 134 | — | 0190-sliders.js |
| showPoint | 15692 | 22 | — | 0190-sliders.js |
| setItems | 15715 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15747 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15795 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15796 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15801 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15817 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15821 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15822 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15837 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15866 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15880 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15905 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15967 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15972 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15973 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15975 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15979 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15991 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16005 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16011 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16020 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16046 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16064 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16088 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16100 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16109 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16112 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16114 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16122 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16142 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16165 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16173 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16175 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16189 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16215 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16217 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16223 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16238 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16246 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16248 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16268 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16291 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16297 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16304 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16326 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16357 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16363 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16373 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16405 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16425 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16427 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16437 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16455 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16463 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16470 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16487 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16499 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16512 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16514 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16519 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16525 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16526 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16528 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16529 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16536 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16546 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16554 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16606 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16627 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16632 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16640 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16655 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16687 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16756 | 65 | — | 0230-area.js |
| syncAreaBox | 16822 | 8 | — | 0230-area.js |
| setAreaOpen | 16832 | 11 | — | 0230-area.js |
| revToggled | 16845 | 11 | — | 0230-area.js |
| revFailed | 16864 | 6 | — | 0230-area.js |
| revLit | 16870 | 1 | — | 0230-area.js |
| revTo3d | 16871 | 25 | — | 0230-area.js |
| revHint | 16898 | 13 | — | 0230-area.js |
| revReady | 16913 | 7 | — | 0230-area.js |
| buildShapes | 16924 | 27 | — | 0230-area.js |
| buildShapes2d | 16951 | 1 | — | 0230-area.js |
| drawShape2d | 16954 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16966 | 23 | — | 0230-area.js |
| areaG | 16989 | 1 | — | 0230-area.js |
| areaTyped | 16993 | 1 | — | 0230-area.js |
| areaPairChanged | 16994 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17066 | 16 | — | 0230-area.js |
| findCrossings | 17086 | 44 | — | 0230-area.js |
| crossingsOver | 17133 | 12 | — | 0230-area.js |
| short | 17146 | 1 | — | 0230-area.js |
| splitRoots | 17148 | 8 | — | 0230-area.js |
| computeArea | 17159 | 12 | — | 0230-area.js |
| areaNotDrawn | 17172 | 10 | — | 0230-area.js |
| areaKey | 17183 | 4 | — | 0230-area.js |
| showAreaMode | 17187 | 7 | — | 0230-area.js |
| setAreaMode | 17194 | 11 | — | 0230-area.js |
| revealArea | 17206 | 9 | — | 0230-area.js |
| computeAreaOnly | 17216 | 95 | — | 0230-area.js |
| seriesY | 17313 | 11 | — | 0230-area.js |
| drawArea | 17324 | 88 | — | 0230-area.js |
| fmtK | 17413 | 5 | — | 0230-area.js |
| revState | 17419 | 4 | — | 0230-area.js |
| revUndoable | 17423 | 12 | — | 0230-area.js |
| revRestore | 17435 | 7 | — | 0230-area.js |
| revOpen | 17443 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17462 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17463 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17465 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17470 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17482 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17485 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17498 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17513 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17562 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17569 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17576 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17587 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17610 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17631 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17645 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17655 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17659 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17714 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17716 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17862 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17889 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17980 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18126 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18158 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18171 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18187 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18188 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18190 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18202 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18215 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18222 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18226 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18237 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18443 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18460 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18626 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18644 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18647 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18671 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18691 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18698 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18723 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18736 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18802 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18915 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18950 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18963 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18993 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19015 | 1 | — | 0260-volume.js |
| shapeTo3d | 19017 | 7 | — | 0260-volume.js |
| buildVolume3d | 19024 | 146 | — | 0260-volume.js |
| volumeAuto | 19172 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19184 | 7 | — | 0260-volume.js |
| drawSphere | 19193 | 26 | — | 0260-volume.js |
| clearVolume | 19220 | 8 | — | 0260-volume.js |
| setVolumeShade | 19230 | 15 | — | 0260-volume.js |
| solidNow | 19253 | 7 | — | 0260-volume.js |
| showSolidValues | 19260 | 17 | — | 0260-volume.js |
| solidRefresh | 19278 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19283 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19290 | 30 | — | 0260-volume.js |
| volumeSetup | 19321 | 10 | — | 0260-volume.js |
| realRegion | 19341 | 10 | — | 0260-volume.js |
| findRealRegion | 19351 | 58 | — | 0260-volume.js |
| signChanges | 19410 | 9 | — | 0260-volume.js |
| polar | 19419 | 1 | — | 0260-volume.js |
| regionExpr | 19422 | 6 | — | 0260-volume.js |
| regionNumeric | 19430 | 10 | — | 0260-volume.js |
| regionDigits | 19441 | 1 | — | 0260-volume.js |
| regionExact | 19447 | 1 | — | 0260-volume.js |
| regionIntegral | 19450 | 8 | — | 0260-volume.js |
| aboutValue | 19459 | 1 | — | 0260-volume.js |
| computeVolume | 19462 | 32 | — | 0260-volume.js |
| encOffer | 19497 | 9 | — | 0260-volume.js |
| computeSurface | 19508 | 71 | — | 0260-volume.js |
| encD | 19602 | 1 | — | 0260-volume.js |
| encGrid | 19604 | 5 | — | 0260-volume.js |
| encParts | 19610 | 22 | — | 0260-volume.js |
| encEdge | 19634 | 14 | — | 0260-volume.js |
| nearSimples | 19649 | 12 | — | 0260-volume.js |
| nearSimple | 19661 | 1 | — | 0260-volume.js |
| shiftSq | 19663 | 1 | — | 0260-volume.js |
| encValues | 19665 | 1 | — | 0260-volume.js |
| encRound | 19667 | 39 | — | 0260-volume.js |
| encRect | 19708 | 33 | — | 0260-volume.js |
| encSum | 19743 | 28 | — | 0260-volume.js |
| encNumeric | 19773 | 6 | — | 0260-volume.js |
| encText | 19780 | 12 | — | 0260-volume.js |
| encExpr | 19794 | 13 | — | 0260-volume.js |
| encIntegral | 19809 | 20 | — | 0260-volume.js |
| encRegion | 19832 | 34 | — | 0260-volume.js |
| computeEnclosed | 19867 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19957 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19958 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19971 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19983 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20004 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20006 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20106 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20179 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20196 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20196 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20198 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20206 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20221 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20229 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20235 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20270 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20280 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20292 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20376 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20382 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20391 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20470 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20472 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20481 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20506 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20537 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20603 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20623 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20636 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20647 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20648 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20654 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20712 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20713 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20713 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20714 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20715 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20716 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20717 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20754 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20768 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20769 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20775 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20799 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20808 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20843 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20850 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20853 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20860 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20878 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20885 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20913 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20919 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20920 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21110 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21123 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21173 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21181 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21197 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21231 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21249 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21250 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21257 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21263 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21275 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21280 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21295 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21314 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21335 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21385 | 10 | — | 0290-3d-plot-1.js |
| labText | 21396 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21399 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21400 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21411 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21426 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21431 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21450 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21465 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21494 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21496 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21498 | 1 | — | 0290-3d-plot-1.js |
| digits | 21500 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21510 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21514 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21521 | 29 | — | 0290-3d-plot-1.js |
| digText | 21551 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21560 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21562 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21564 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21568 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21580 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21660 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21669 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21685 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21692 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21865 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21892 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21921 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21942 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21954 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21967 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21980 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22038 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22041 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22070 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22148 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22179 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22220 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22265 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22272 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22278 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22287 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22292 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22298 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22299 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22300 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22304 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22305 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22306 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22314 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22366 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22390 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22447 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22477 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22510 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22534 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22541 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22600 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22607 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22818 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22837 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22880 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22883 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22884 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22886 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22890 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22896 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23011 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23060 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23080 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23215 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23228 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23285 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23406 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23571 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23614 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23815 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23836 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23838 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23849 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23868 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23899 | 1 | — | 0310-3d-plot-3.js |
| pp | 23901 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23904 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23911 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23921 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23928 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23966 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24006 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24014 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24021 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24051 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24053 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24060 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24077 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24091 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24166 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24281 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24351 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24380 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24433 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24458 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24517 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24529 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24781 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24785 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25572 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25585 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25606 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25637 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25857 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25858 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25860 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25869 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25870 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25872 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25875 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25876 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25882 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25893 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25894 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25907 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25940 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25954 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25974 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25997 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26021 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26041 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26058 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26063 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26069 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26083 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26084 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26101 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26127 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26141 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26165 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26178 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26205 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26748 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26754 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26758 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26759 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26760 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26766 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26785 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26843 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26847 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26853 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26861 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26874 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27079 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27136 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27139 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27142 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27143 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27144 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27170 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27177 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27189 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27198 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27218 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27241 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27247 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27251 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27270 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27308 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27352 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27386 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27388 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27389 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27395 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27397 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27409 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27422 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27434 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27445 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27464 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27477 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27499 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27506 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27518 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27523 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27568 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27596 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27611 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27659 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27907 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27932 | 14 | — | 0380-user-definitions.js |
| noteNames | 27947 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27966 | 8 | — | 0380-user-definitions.js |
| noArgument | 27975 | 1 | — | 0380-user-definitions.js |
| savedForm | 27977 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27982 | 30 | — | 0380-user-definitions.js |
| renameDef | 28016 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28027 | 5 | — | 0380-user-definitions.js |
| defsNow | 28065 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28071 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28087 | 1 | — | 0380-user-definitions.js |
| openDefs | 28088 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28243 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28251 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28270 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28298 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28308 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28309 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28318 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28329 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28339 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28383 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28404 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28416 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28429 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28442 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28443 | 28 | — | 0400-history-search-selection.js |
| selKey | 28476 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28477 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28501 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28526 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28534 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28563 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28570 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28584 | 15 | — | 0400-history-search-selection.js |
| selMore | 28599 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28672 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28677 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28689 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28690 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28706 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28715 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28745 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28759 | 7 | — | 0410-memory-keys.js |
| showMemory | 28766 | 11 | — | 0410-memory-keys.js |
| memOp | 28783 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28802 | 1 | — | 0410-memory-keys.js |
| memRecall | 28811 | 3 | — | 0410-memory-keys.js |
| memAdd | 28816 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28886 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28900 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28917 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28922 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28939 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28949 | 5 | — | 0420-what-is-new.js |
| CARDS | 28956 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28964 | 5 | — | 0420-what-is-new.js |
| closeNews | 28971 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28972 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29016 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29039 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29040 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29043 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29054 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29056 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29084 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29090 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29098 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29103 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29112 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29162 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29164 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29180 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29190 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29200 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29208 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29210 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29231 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29253 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29271 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29280 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29297 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29300 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29306 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29315 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29325 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29336 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29361 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29365 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29372 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29393 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29394 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29408 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29414 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29420 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29435 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29539 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29546 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29574 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29580 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29589 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29596 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29603 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29609 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29614 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29619 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29620 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29621 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29630 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29635 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29646 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29653 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29677 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29680 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29697 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29728 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29738 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29743 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29746 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29749 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29753 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29764 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29783 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30005 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30022 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30024 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30032 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30036 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30043 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30052 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30059 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30066 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30089 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30090 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30094 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30106 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30120 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30182 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30215 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30302 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30315 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30352 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30354 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30356 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30359 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30366 | 1 | — | 0440-everyday-calculations.js |
| grown | 30369 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30371 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30450 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30452 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30491 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30498 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30500 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30501 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30503 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30503 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30505 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30507 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30510 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30514 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30514 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30516 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30517 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30518 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30520 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30522 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30535 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30539 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30540 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30544 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30603 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30613 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30623 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30721 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30795 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30844 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30921 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30965 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30975 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31035 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31042 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31044 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31064 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31065 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31066 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31068 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31071 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31072 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31118 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31133 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31137 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31143 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31149 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31196 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31212 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31214 | 5 | — | 0460-statistics-1.js |
| statNum | 31220 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31235 | 5 | — | 0460-statistics-1.js |
| statVal | 31244 | 4 | — | 0460-statistics-1.js |
| statPlain | 31256 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31267 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31279 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31291 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31304 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31311 | 4 | — | 0460-statistics-1.js |
| statMedian | 31321 | 1 | — | 0460-statistics-1.js |
| statSum | 31325 | 5 | — | 0460-statistics-1.js |
| statOne | 31331 | 17 | — | 0460-statistics-1.js |
| allSame | 31351 | 1 | — | 0460-statistics-1.js |
| statLine | 31354 | 17 | — | 0460-statistics-1.js |
| statR2 | 31373 | 10 | — | 0460-statistics-1.js |
| statModels | 31384 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31501 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31515 | 1 | — | 0460-statistics-1.js |
| notePut | 31516 | 1 | — | 0460-statistics-1.js |
| noteSum | 31517 | 1 | — | 0460-statistics-1.js |
| cellPut | 31520 | 1 | — | 0460-statistics-1.js |
| cellSum | 31521 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31522 | 21 | — | 0460-statistics-1.js |
| slipKey | 31571 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31573 | 155 | — | 0460-statistics-1.js |
| importDecode | 31745 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31763 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31784 | 7 | — | 0460-statistics-1.js |
| importParse | 31792 | 33 | — | 0460-statistics-1.js |
| importFailText | 31825 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31839 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31854 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31930 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31954 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31960 | 2 | — | 0460-statistics-1.js |
| noteWord | 31964 | 1 | — | 0460-statistics-1.js |
| noteUses | 31966 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31980 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32670 | 9 | — | 0470-statistics-2.js |
| DISTS | 32680 | 7 | — | 0470-statistics-2.js |
| distCheck | 32689 | 7 | — | 0470-statistics-2.js |
| distPdf | 32697 | 14 | — | 0470-statistics-2.js |
| distMoments | 32732 | 7 | — | 0470-statistics-2.js |
| distRange | 32739 | 8 | — | 0470-statistics-2.js |
| distExpr | 32753 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32768 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32788 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32831 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32859 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32875 | 8 | — | 0470-statistics-2.js |
| tickNum | 32883 | 1 | — | 0470-statistics-2.js |
| binStep | 32887 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32898 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32900 | 1 | — | 0470-statistics-2.js |
| statsNow | 32906 | 1 | — | 0470-statistics-2.js |
| statsWith | 32913 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32925 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32948 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32962 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33716 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33722 | 5 | — | 0470-statistics-2.js |
| unitKind | 33740 | 1 | — | 0470-statistics-2.js |
| convUnits | 33743 | 1 | — | 0470-statistics-2.js |
| unitShort | 33745 | 1 | — | 0470-statistics-2.js |
| unitName | 33747 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33749 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33750 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33752 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33754 | 4 | — | 0470-statistics-2.js |
| plainText | 33764 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33766 | 6 | — | 0470-statistics-2.js |
| currencySign | 33773 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33780 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33782 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33785 | 1 | — | 0470-statistics-2.js |
| unitParts | 33787 | 13 | — | 0470-statistics-2.js |
| unitWords | 33801 | 1 | — | 0470-statistics-2.js |
| unitFind | 33803 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33825 | 33 | — | 0470-statistics-2.js |
| openConverter | 33860 | 5 | — | 0470-statistics-2.js |
| convertPane | 33872 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33879 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34343 | 1 | — | 0480-tools-1.js |
| toolMatches | 34344 | 6 | — | 0480-tools-1.js |
| toolTexts | 34355 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34368 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34377 | 4 | — | 0480-tools-1.js |
| toolMoment | 34386 | 1 | — | 0480-tools-1.js |
| toolCopy | 34387 | 1 | — | 0480-tools-1.js |
| toolKeep | 34388 | 1 | — | 0480-tools-1.js |
| toolMemo | 34390 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34391 | 1 | — | 0480-tools-1.js |
| itApi | 34392 | 8 | — | 0480-tools-1.js |
| loadCAD | 34401 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34407 | 4 | — | 0480-tools-1.js |
| cadApi | 34411 | 12 | — | 0480-tools-1.js |
| openCAD | 34423 | 4 | — | 0480-tools-1.js |
| pickCad | 34429 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34454 | 8 | — | 0480-tools-1.js |
| cadArrived | 34462 | 26 | — | 0480-tools-1.js |
| loadAR | 34489 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34492 | 4 | — | 0480-tools-1.js |
| arApi | 34498 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34505 | 3 | — | 0480-tools-1.js |
| loadTech | 34511 | 4 | — | 0480-tools-1.js |
| jsonOf | 34515 | 1 | — | 0480-tools-1.js |
| techApi | 34516 | 23 | — | 0480-tools-1.js |
| openTech | 34539 | 3 | — | 0480-tools-1.js |
| openToolLine | 34543 | 1 | — | 0480-tools-1.js |
| itKindOf | 34548 | 17 | — | 0480-tools-1.js |
| itWork | 34565 | 4 | — | 0480-tools-1.js |
| itPreview | 34570 | 8 | — | 0480-tools-1.js |
| itCommit | 34579 | 13 | — | 0480-tools-1.js |
| updateItBand | 34595 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34611 | 3 | — | 0480-tools-1.js |
| useTool | 34614 | 11 | — | 0480-tools-1.js |
| toolRow | 34625 | 5 | — | 0480-tools-1.js |
| openTools | 34630 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34696 | 2 | — | 0480-tools-1.js |
| PV | 34699 | 23 | — | 0480-tools-1.js |
| PHYS | 34724 | 146 | — | 0480-tools-1.js |
| typedSig | 34872 | 8 | — | 0480-tools-1.js |
| sigRound | 34884 | 17 | — | 0480-tools-1.js |
| unitShow | 34902 | 1 | — | 0480-tools-1.js |
| supNum | 34903 | 1 | — | 0480-tools-1.js |
| unitDim | 34906 | 8 | — | 0480-tools-1.js |
| closedExpr | 34917 | 1 | — | 0480-tools-1.js |
| physValue | 34918 | 16 | — | 0480-tools-1.js |
| physParse | 34935 | 6 | — | 0480-tools-1.js |
| physAsk | 34954 | 1 | — | 0480-tools-1.js |
| physGate | 34956 | 21 | — | 0480-tools-1.js |
| physSolve | 34977 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35029 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35226 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35227 | 1 | — | 0480-tools-1.js |
| prRng | 35230 | 5 | — | 0480-tools-1.js |
| prGcd | 35235 | 1 | — | 0480-tools-1.js |
| prQ | 35236 | 1 | — | 0480-tools-1.js |
| prQtext | 35237 | 1 | — | 0480-tools-1.js |
| prPoly | 35240 | 9 | — | 0480-tools-1.js |
| prMake | 35250 | 75 | — | 0480-tools-1.js |
| prSteps | 35326 | 1 | — | 0480-tools-1.js |
| prAsk | 35327 | 6 | — | 0480-tools-1.js |
| prAnswer | 35334 | 8 | — | 0480-tools-1.js |
| prParts | 35343 | 7 | — | 0480-tools-1.js |
| prJudge | 35351 | 23 | — | 0480-tools-1.js |
| prHint | 35375 | 11 | — | 0480-tools-1.js |
| prRedo | 35386 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35387 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35388 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35392 | 2 | — | 0480-tools-1.js |
| prIsIT | 35394 | 1 | — | 0480-tools-1.js |
| prSub | 35395 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35396 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35397 | 76 | — | 0480-tools-1.js |
| prAskIT | 35473 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35499 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35511 | 18 | — | 0480-tools-1.js |
| prHintIT | 35530 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35558 | 32 | — | 0480-tools-1.js |
| itGoName | 35706 | 6 | — | 0490-tools-2.js |
| itGo | 35712 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35717 | 23 | — | 0490-tools-2.js |
| openITIndex | 35740 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35754 | 13 | — | 0490-tools-2.js |
| prPrint | 35767 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35777 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35887 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35971 | 1 | — | 0490-tools-2.js |
| cardOf | 35980 | 1 | — | 0490-tools-2.js |
| levelName | 35981 | 1 | — | 0490-tools-2.js |
| openLearn | 35982 | 30 | — | 0490-tools-2.js |
| cardGraph | 36013 | 37 | — | 0490-tools-2.js |
| cardExample | 36054 | 18 | — | 0490-tools-2.js |
| cardSection | 36072 | 1 | — | 0490-tools-2.js |
| symLearned | 36089 | 1 | — | 0490-tools-2.js |
| symDictInto | 36090 | 25 | — | 0490-tools-2.js |
| symExample | 36119 | 7 | — | 0490-tools-2.js |
| symSlider | 36127 | 28 | — | 0490-tools-2.js |
| openSymCard | 36156 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36183 | 33 | — | 0490-tools-2.js |
| openCard | 36217 | 34 | — | 0490-tools-2.js |
| autoArgs | 36252 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36253 | 27 | — | 0490-tools-2.js |
| keyWhere | 36284 | 8 | — | 0490-tools-2.js |
| howShown | 36292 | 1 | — | 0490-tools-2.js |
| howGo | 36293 | 1 | — | 0490-tools-2.js |
| howRow | 36294 | 9 | — | 0490-tools-2.js |
| cardForLine | 36304 | 24 | — | 0490-tools-2.js |
| cardKeys | 36329 | 1 | — | 0490-tools-2.js |
| cardHow | 36334 | 7 | — | 0490-tools-2.js |
| lsE | 36342 | 1 | — | 0490-tools-2.js |
| lsS | 36343 | 1 | — | 0490-tools-2.js |
| ownText | 36345 | 1 | — | 0490-tools-2.js |
| lessonFill | 36356 | 10 | — | 0490-tools-2.js |
| prHow | 36368 | 1 | — | 0490-tools-2.js |
| unitSheet | 36371 | 10 | — | 0490-tools-2.js |
| newestLine | 36384 | 1 | — | 0490-tools-2.js |
| openToolId | 36385 | 1 | — | 0490-tools-2.js |
| open3dTry | 36386 | 7 | — | 0490-tools-2.js |
| needLine | 36393 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36394 | 36 | — | 0490-tools-2.js |
| openAppCard | 36430 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36449 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36454 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36462 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36474 | 8 | — | 0500-lists.js |
| openLists | 36482 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36506 | 2 | — | 0510-result-actions.js |
| copyActs | 36508 | 1 | — | 0510-result-actions.js |
| valueSheet | 36509 | 6 | — | 0510-result-actions.js |
| resultSheet | 36523 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36536 | 7 | — | 0510-result-actions.js |
| keepResult | 36551 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36561 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36737 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36945 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36987 | 1 | — | 0520-settings.js |
| updateChips | 36988 | 12 | — | 0520-settings.js |
| fitBar | 37008 | 6 | — | 0520-settings.js |
| fitEntry | 37033 | 27 | — | 0520-settings.js |
| fieldInSight | 37062 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37072 | 10 | — | 0520-settings.js |
| precisionOther | 37083 | 6 | — | 0520-settings.js |
| cycle | 37089 | 7 | — | 0520-settings.js |
| quickNow | 37100 | 1 | — | 0520-settings.js |
| quickSheet | 37101 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37123 | 6 | — | 0520-settings.js |
| saveSettings | 37134 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37152 | 5 | — | 0530-about.js |
| shareApp | 37158 | 6 | — | 0530-about.js |
| sendFeedback | 37166 | 9 | — | 0530-about.js |
| openAbout | 37175 | 53 | — | 0530-about.js |
| loadLicenses | 37229 | 10 | — | 0530-about.js |
| openLicenses | 37239 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37268 | 1 | — | 0540-pro.js |
| proPrompt | 37274 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37311 | 5 | — | 0540-pro.js |
| openTerms | 37319 | 1 | — | 0540-pro.js |
| cautionLine | 37325 | 4 | — | 0540-pro.js |
| joinSentences | 37330 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37335 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37347 | 1 | — | 0540-pro.js |
| PRO_LINE | 37349 | 24 | — | 0540-pro.js |
| PRO_INFO | 37374 | 32 | — | 0540-pro.js |
| proFeatures | 37410 | 7 | — | 0540-pro.js |
| proIco | 37440 | 6 | — | 0540-pro.js |
| freeFeatures | 37447 | 6 | — | 0540-pro.js |
| openPro | 37453 | 7 | — | 0540-pro.js |
| proStrip | 37464 | 18 | — | 0540-pro.js |
| fillPro | 37482 | 78 | — | 0540-pro.js |
| buyPro | 37560 | 4 | — | 0540-pro.js |
| restorePro | 37564 | 5 | — | 0540-pro.js |
| proChanged | 37570 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37586 | 30 | — | 0550-export.js |
| plainNumber | 37621 | 4 | — | 0550-export.js |
| clearHistImport | 37633 | 4 | histImport | 0550-export.js |
| importHistory | 37637 | 6 | histImport | 0550-export.js |
| csvContext | 37658 | 6 | — | 0550-export.js |
| readContext | 37664 | 13 | — | 0550-export.js |
| mapSnapshot | 37677 | 1 | — | 0550-export.js |
| fitFormOk | 37682 | 1 | — | 0550-export.js |
| histArith | 37683 | 1 | — | 0550-export.js |
| histValueOk | 37684 | 1 | — | 0550-export.js |
| saysExact | 37687 | 1 | — | 0550-export.js |
| keptValueOk | 37688 | 1 | — | 0550-export.js |
| histDec | 37696 | 1 | — | 0550-export.js |
| histKindCell | 37704 | 1 | — | 0550-export.js |
| histValueCell | 37712 | 1 | — | 0550-export.js |
| histSolFits | 37715 | 9 | — | 0550-export.js |
| histValueFits | 37727 | 21 | — | 0550-export.js |
| histToolFromFile | 37752 | 15 | — | 0550-export.js |
| exprForm | 37771 | 1 | — | 0550-export.js |
| histKeyExpr | 37772 | 1 | — | 0550-export.js |
| histFromComma | 37774 | 7 | — | 0550-export.js |
| histFromFile | 37785 | 6 | — | 0550-export.js |
| histExprFromFile | 37794 | 4 | — | 0550-export.js |
| histMinute | 37800 | 1 | — | 0550-export.js |
| histFileSame | 37813 | 23 | — | 0550-export.js |
| histAnswerKey | 37839 | 6 | — | 0550-export.js |
| histSameLine | 37848 | 2 | — | 0550-export.js |
| renumberRead | 37854 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37869 | 6 | — | 0550-export.js |
| parseHistoryFile | 37876 | 98 | — | 0550-export.js |
| histCsvKey | 37999 | 1 | — | 0550-export.js |
| readHistoryFile | 38008 | 85 | histPinned | 0550-export.js |
| historyFileText | 38097 | 1 | — | 0550-export.js |
| exportHistory | 38100 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38124 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38129 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38137 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38147 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38153 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38162 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38180 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38210 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38233 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38245 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38256 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38294 | 7 | — | 0570-back-pause.js |
| resetKeys | 38305 | 5 | — | 0570-back-pause.js |
| resetSheet | 38310 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38335 | 12 | — | 0570-back-pause.js |
| undoReady | 38349 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38353 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38355 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38358 | 7 | — | 0570-back-pause.js |
| resetAll | 38365 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38395 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38404 | 23 | — | 0570-back-pause.js |
| defsOf | 38427 | 1 | — | 0570-back-pause.js |
| namesGone | 38429 | 10 | — | 0570-back-pause.js |
| putBackLater | 38442 | 7 | — | 0570-back-pause.js |
| lostSheet | 38451 | 10 | — | 0570-back-pause.js |
| resetUndo | 38461 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38522 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38531 | 4 | — | 0570-back-pause.js |
| plainObj | 38535 | 1 | — | 0570-back-pause.js |
| keptInner | 38537 | 1 | — | 0570-back-pause.js |
| nameOk | 38539 | 1 | — | 0570-back-pause.js |
| textOk | 38540 | 1 | — | 0570-back-pause.js |
| defVarOk | 38541 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38542 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38545 | 2 | — | 0570-back-pause.js |
| backupValue | 38548 | 57 | — | 0570-back-pause.js |
| backupCheck | 38608 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38657 | 4 | — | 0570-back-pause.js |
| utf8Size | 38682 | 10 | — | 0570-back-pause.js |
| megabytes | 38692 | 1 | — | 0570-back-pause.js |
| groupedInt | 38693 | 1 | — | 0570-back-pause.js |
| backupOver | 38695 | 35 | — | 0570-back-pause.js |
| backupData | 38731 | 24 | — | 0570-back-pause.js |
| backupExport | 38755 | 31 | — | 0570-back-pause.js |
| backupSaved | 38787 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38801 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38819 | 13 | — | 0570-back-pause.js |
| backupArrived | 38833 | 7 | — | 0570-back-pause.js |
| backupSheet | 38841 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38871 | 1 | — | 0570-back-pause.js |
| defineEach | 38873 | 13 | — | 0570-back-pause.js |
| backupApply | 38886 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38937 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38938 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38971 | 3 | — | 0580-boot.js |
| activeSkin | 38974 | 1 | — | 0580-boot.js |
| skinFace | 38976 | 6 | — | 0580-boot.js |
| openSettingAt | 38983 | 8 | — | 0580-boot.js |
| openThemes | 38992 | 5 | — | 0580-boot.js |
| closeSkinTip | 39002 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39003 | 21 | skinTip | 0580-boot.js |
| tellBars | 39027 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39037 | 7 | — | 0580-boot.js |
| addKeyHint | 39045 | 4 | — | 0580-boot.js |
| syncKeyHints | 39049 | 6 | — | 0580-boot.js |
| fitKeyHints | 39057 | 13 | — | 0580-boot.js |
| applyTheme | 39071 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39102 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39127 | 19 | — | 0580-boot.js |
| chooseLanguage | 39149 | 5 | — | 0580-boot.js |
| langAutoLabel | 39155 | 5 | — | 0580-boot.js |
| langAutoNote | 39160 | 1 | — | 0580-boot.js |
| setLanguage | 39161 | 25 | — | 0580-boot.js |
| laterScript | 39214 | 20 | — | 0580-boot.js |
| holdTaps | 39235 | 8 | — | 0580-boot.js |
| readKatex | 39244 | 8 | — | 0580-boot.js |
| afterStart | 39253 | 1 | — | 0580-boot.js |
| boot | 39254 | 33 | — | 0580-boot.js |
| startEngine | 39287 | 45 | commitWaiting, engineAsked, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39332 | 7 | — | 0580-boot.js |
